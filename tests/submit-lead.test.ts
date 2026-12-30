import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  initialLeadActionState,
} from "../src/lib/schemas/lead";

const { sendMock, resendConstructorMock } = vi.hoisted(() => ({
  sendMock: vi.fn(),
  resendConstructorMock: vi.fn(),
}));

vi.mock("resend", () => ({
  Resend: class {
    emails = { send: sendMock };

    constructor(apiKey: string) {
      resendConstructorMock(apiKey);
    }
  },
}));

import { submitLead } from "../src/app/actions/submit-lead";

function createLeadFormData(): FormData {
  const formData = new FormData();
  formData.set("fullName", "Ada Lovelace");
  formData.set("workEmail", "ada@example.com");
  formData.set("companyWebsite", "Ada & Co <example.com>");
  formData.set("serviceNeeded", "web-mobile-app");
  formData.set("estimatedBudget", "15000-50000");
  formData.set(
    "projectBrief",
    "Review <portal> & discuss project goals.\nSecond line.",
  );
  formData.set("website_url", "");
  return formData;
}

describe("submitLead", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubEnv("PLAYWRIGHT_TEST", "false");
    vi.stubEnv("RESEND_API_KEY", "test-api-key");
    vi.stubEnv("CONTACT_FROM_EMAIL", "Perttos Digital <leads@example.com>");
    vi.stubEnv("CONTACT_RECEIVER_EMAIL", "inquiries@example.com");
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
  });

  it("logs the validated inquiry and skips Resend during Playwright tests", async () => {
    vi.stubEnv("PLAYWRIGHT_TEST", "true");
    const log = vi.spyOn(console, "info").mockImplementation(() => {});

    await expect(
      submitLead(initialLeadActionState, createLeadFormData()),
    ).resolves.toEqual({
      success: true,
      message: "Thank you! Your inquiry has been received.",
    });

    expect(log).toHaveBeenCalledWith(
      "[lead-capture:local]",
      expect.objectContaining({
        fullName: "Ada Lovelace",
        workEmail: "ada@example.com",
      }),
    );
    expect(resendConstructorMock).not.toHaveBeenCalled();
    expect(sendMock).not.toHaveBeenCalled();
  });

  it("logs the validated inquiry and skips Resend when the API key is missing", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    const log = vi.spyOn(console, "info").mockImplementation(() => {});

    await expect(
      submitLead(initialLeadActionState, createLeadFormData()),
    ).resolves.toMatchObject({
      success: true,
      message: "Thank you! Your inquiry has been received.",
    });

    expect(log).toHaveBeenCalledWith(
      "[lead-capture:local]",
      expect.objectContaining({ fullName: "Ada Lovelace" }),
    );
    expect(resendConstructorMock).not.toHaveBeenCalled();
    expect(sendMock).not.toHaveBeenCalled();
  });

  it("sends a formatted, escaped inquiry through Resend", async () => {
    vi.stubEnv(
      "CONTACT_FROM_EMAIL",
      "  Perttos Digital <leads@example.com>  ",
    );
    sendMock.mockResolvedValue({
      data: { id: "email-123" },
      error: null,
      headers: null,
    });

    await expect(
      submitLead(initialLeadActionState, createLeadFormData()),
    ).resolves.toEqual({
      success: true,
      message: "Thank you! Your inquiry has been received.",
    });

    expect(resendConstructorMock).toHaveBeenCalledWith("test-api-key");
    expect(sendMock).toHaveBeenCalledWith(
      expect.objectContaining({
        from: "Perttos Digital <leads@example.com>",
        to: "inquiries@example.com",
        replyTo: "ada@example.com",
        subject: "New Perttos Digital project inquiry",
        html: expect.stringContaining("Ada &amp; Co &lt;example.com&gt;"),
        text: expect.stringContaining("Service type: Web / mobile app"),
      }),
    );
    const sentEmail = sendMock.mock.calls[0][0];
    expect(sentEmail.html).toContain(
      "Review &lt;portal&gt; &amp; discuss project goals.<br>Second line.",
    );
    expect(sentEmail.text).toContain("Name: Ada Lovelace");
    expect(sentEmail.text).toContain("Email: ada@example.com");
    expect(sentEmail.text).toContain("Company / website: Ada & Co <example.com>");
    expect(sentEmail.text).toContain("Estimated budget: $15,000 - $50,000");
    expect(sentEmail.text).toContain(
      "Review <portal> & discuss project goals.\nSecond line.",
    );
  });

  it("does not call Resend when the sender address is malformed", async () => {
    vi.stubEnv("CONTACT_FROM_EMAIL", "Perttos Digital - leads@example.com");
    vi.spyOn(console, "error").mockImplementation(() => {});

    await expect(
      submitLead(initialLeadActionState, createLeadFormData()),
    ).resolves.toEqual({
      success: false,
      message: "Unable to send message right now. Please try again later.",
    });

    expect(resendConstructorMock).not.toHaveBeenCalled();
    expect(sendMock).not.toHaveBeenCalled();
  });

  it("returns a clean failure when Resend reports an API error", async () => {
    sendMock.mockResolvedValue({
      data: null,
      error: new Error("provider unavailable"),
      headers: null,
    });
    vi.spyOn(console, "error").mockImplementation(() => {});

    await expect(
      submitLead(initialLeadActionState, createLeadFormData()),
    ).resolves.toEqual({
      success: false,
      message: "Unable to send message right now. Please try again later.",
    });
  });

  it("returns a clean failure when the Resend request throws", async () => {
    sendMock.mockRejectedValue(new Error("network unavailable"));
    vi.spyOn(console, "error").mockImplementation(() => {});

    await expect(
      submitLead(initialLeadActionState, createLeadFormData()),
    ).resolves.toEqual({
      success: false,
      message: "Unable to send message right now. Please try again later.",
    });
  });
});
