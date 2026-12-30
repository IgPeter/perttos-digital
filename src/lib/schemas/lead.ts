import { z } from "zod";

export const LEAD_SERVICE_OPTIONS = [
  { value: "web-mobile-app", label: "Web / mobile app" },
  { value: "traffic-sales-growth", label: "Traffic & sales growth" },
  { value: "both", label: "Both" },
] as const;

export const LEAD_BUDGET_OPTIONS = [
  { value: "under-5000", label: "Under $5,000" },
  { value: "5000-15000", label: "$5,000 - $15,000" },
  { value: "15000-50000", label: "$15,000 - $50,000" },
  { value: "over-50000", label: "Over $50,000" },
  { value: "not-sure", label: "Not sure yet" },
] as const;

export const leadSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, { error: "Please enter your full name." })
    .max(100, { error: "Name must be 100 characters or fewer." }),
  workEmail: z
    .string()
    .trim()
    .email({ error: "Please enter a valid email address." })
    .max(254, { error: "Email address is too long." }),
  companyWebsite: z
    .string()
    .trim()
    .max(200, { error: "Company or website must be 200 characters or fewer." })
    .optional(),
  serviceNeeded: z.enum(
    ["web-mobile-app", "traffic-sales-growth", "both"],
    { error: "Please choose a service." },
  ),
  estimatedBudget: z.enum(
    ["under-5000", "5000-15000", "15000-50000", "over-50000", "not-sure"],
    { error: "Please choose a budget range." },
  ),
  projectBrief: z
    .string()
    .trim()
    .min(20, { error: "Please provide at least 20 characters about your project." })
    .max(5000, { error: "Project brief must be 5,000 characters or fewer." }),
  website_url: z.string().max(500).optional(),
});

export type LeadFormValues = z.infer<typeof leadSchema>;

export interface LeadActionState {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
}

export const initialLeadActionState: LeadActionState = {
  success: false,
  message: "",
};

export function getLeadFieldErrors(
  error: z.ZodError,
): Record<string, string[]> {
  const fieldErrors: Record<string, string[]> = {};

  for (const issue of error.issues) {
    const field = issue.path[0];

    if (typeof field !== "string") {
      continue;
    }

    const messages = fieldErrors[field] ?? [];
    messages.push(issue.message);
    fieldErrors[field] = messages;
  }

  return fieldErrors;
}
