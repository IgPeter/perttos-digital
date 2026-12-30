"use server";

import { Resend } from "resend";
import { z } from "zod";
import {
  getLeadFieldErrors,
  LEAD_BUDGET_OPTIONS,
  LEAD_SERVICE_OPTIONS,
  leadSchema,
  type LeadActionState,
  type LeadFormValues,
} from "../../lib/schemas/lead";

const SUCCESS_MESSAGE = "Thank you! Your inquiry has been received.";
const DELIVERY_ERROR_MESSAGE =
  "Unable to send message right now. Please try again later.";
const HTML_ESCAPE_MAP: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

function getOptionLabel<T extends readonly { value: string; label: string }[]>(
  options: T,
  value: T[number]["value"],
): string {
  const option = options.find((candidate) => candidate.value === value);

  if (!option) {
    throw new Error(`Missing label for validated lead option "${value}".`);
  }

  return option.label;
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => HTML_ESCAPE_MAP[character]);
}

function isValidFromAddress(value: string): boolean {
  const displayNameAddress = /^(.*?)\s+<([^<>]+)>$/.exec(value);
  const email = displayNameAddress ? displayNameAddress[2] : value;

  if (displayNameAddress && displayNameAddress[1].trim().length === 0) {
    return false;
  }

  return z.email().safeParse(email).success;
}

function createEmailSummary(data: LeadFormValues): {
  html: string;
  text: string;
} {
  const company = data.companyWebsite?.trim() || "Not provided";
  const service = getOptionLabel(LEAD_SERVICE_OPTIONS, data.serviceNeeded);
  const budget = getOptionLabel(LEAD_BUDGET_OPTIONS, data.estimatedBudget);
  const fields = [
    ["Name", data.fullName],
    ["Email", data.workEmail],
    ["Company / website", company],
    ["Service type", service],
    ["Estimated budget", budget],
  ] as const;
  const htmlFields = fields
    .map(
      ([label, value]) =>
        `<tr><th align="left">${escapeHtml(label)}</th><td>${escapeHtml(value)}</td></tr>`,
    )
    .join("");
  const textFields = fields
    .map(([label, value]) => `${label}: ${value}`)
    .join("\n");
  const htmlBrief = escapeHtml(data.projectBrief)
    .replace(/\r\n?/g, "\n")
    .replace(/\n/g, "<br>");

  return {
    html: [
      "<h1>New project inquiry</h1>",
      `<table><tbody>${htmlFields}</tbody></table>`,
      "<h2>Project brief</h2>",
      `<p>${htmlBrief}</p>`,
    ].join(""),
    text: [
      "New project inquiry",
      "",
      textFields,
      "",
      "Project brief:",
      data.projectBrief,
    ].join("\n"),
  };
}

export async function submitLead(
  _previousState: LeadActionState,
  formData: FormData,
): Promise<LeadActionState> {
  const honeypot = formData.get("website_url");

  if (
    honeypot !== null &&
    (typeof honeypot !== "string" || honeypot.trim().length > 0)
  ) {
    return { success: true, message: SUCCESS_MESSAGE };
  }

  const parsed = leadSchema.safeParse({
    fullName: formData.get("fullName"),
    workEmail: formData.get("workEmail"),
    companyWebsite: formData.get("companyWebsite") ?? "",
    serviceNeeded: formData.get("serviceNeeded"),
    estimatedBudget: formData.get("estimatedBudget"),
    projectBrief: formData.get("projectBrief"),
    website_url: typeof honeypot === "string" ? honeypot : "",
  });

  if (!parsed.success) {
    return {
      success: false,
      message: "Please review the highlighted fields.",
      errors: getLeadFieldErrors(parsed.error),
    };
  }

  const validatedData = parsed.data;
  const apiKey = process.env.RESEND_API_KEY;

  if (process.env.PLAYWRIGHT_TEST === "true" || !apiKey) {
    console.info("[lead-capture:local]", validatedData);
    return { success: true, message: SUCCESS_MESSAGE };
  }

  const from = process.env.CONTACT_FROM_EMAIL?.trim();
  const to = process.env.CONTACT_RECEIVER_EMAIL?.trim();

  if (!from || !to) {
    console.error(
      "[lead-capture] CONTACT_FROM_EMAIL and CONTACT_RECEIVER_EMAIL must be configured.",
    );
    return { success: false, message: DELIVERY_ERROR_MESSAGE };
  }

  if (!isValidFromAddress(from)) {
    console.error(
      "[lead-capture] CONTACT_FROM_EMAIL must be an email address or a display name followed by <email@example.com>.",
    );
    return { success: false, message: DELIVERY_ERROR_MESSAGE };
  }

  const { html, text } = createEmailSummary(validatedData);

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: validatedData.workEmail,
      subject: "New Perttos Digital project inquiry",
      html,
      text,
    });

    if (error) {
      console.error("[lead-capture] Resend could not send the inquiry.", error);
      return { success: false, message: DELIVERY_ERROR_MESSAGE };
    }
  } catch (error) {
    console.error("[lead-capture] Resend request failed.", error);
    return { success: false, message: DELIVERY_ERROR_MESSAGE };
  }

  return { success: true, message: SUCCESS_MESSAGE };
}
