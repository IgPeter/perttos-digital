import { describe, expect, it } from "vitest";
import {
  getLeadFieldErrors,
  leadSchema,
} from "../src/lib/schemas/lead";

const validLead = {
  fullName: "Ada Lovelace",
  workEmail: "ada@example.com",
  companyWebsite: "",
  serviceNeeded: "web-mobile-app",
  estimatedBudget: "15000-50000",
  projectBrief:
    "We need a customer portal that helps small businesses track orders.",
  website_url: "",
};

describe("leadSchema", () => {
  it("accepts a complete lead with an optional company field left blank", () => {
    const result = leadSchema.safeParse(validLead);

    expect(result.success).toBe(true);

    if (result.success) {
      expect(result.data.fullName).toBe("Ada Lovelace");
      expect(result.data.companyWebsite).toBe("");
    }
  });

  it("reports invalid required fields and unsupported option values", () => {
    const result = leadSchema.safeParse({
      ...validLead,
      fullName: " ",
      workEmail: "not-an-email",
      serviceNeeded: "something-else",
      estimatedBudget: "unknown",
      projectBrief: "Too short",
    });

    expect(result.success).toBe(false);

    if (!result.success) {
      expect(getLeadFieldErrors(result.error)).toEqual(
        expect.objectContaining({
          fullName: expect.arrayContaining([expect.any(String)]),
          workEmail: expect.arrayContaining([expect.any(String)]),
          serviceNeeded: expect.arrayContaining([expect.any(String)]),
          estimatedBudget: expect.arrayContaining([expect.any(String)]),
          projectBrief: expect.arrayContaining([expect.any(String)]),
        }),
      );
    }
  });
});
