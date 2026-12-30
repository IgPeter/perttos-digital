"use client";

import { useActionState, useState, type FormEvent } from "react";
import { submitLead } from "@/app/actions/submit-lead";
import {
  getLeadFieldErrors,
  initialLeadActionState,
  LEAD_BUDGET_OPTIONS,
  LEAD_SERVICE_OPTIONS,
  leadSchema,
} from "@/lib/schemas/lead";

function FieldErrors({
  id,
  errors,
}: {
  id: string;
  errors: string[];
}) {
  if (errors.length === 0) {
    return null;
  }

  return (
    <ul className="mt-1 space-y-1 text-sm text-red-700" id={id}>
      {errors.map((error) => (
        <li key={error}>{error}</li>
      ))}
    </ul>
  );
}

export function LeadForm() {
  const [state, formAction, isPending] = useActionState(
    submitLead,
    initialLeadActionState,
  );
  const [clientErrors, setClientErrors] = useState<Record<string, string[]>>({});

  function errorsFor(field: string): string[] {
    return clientErrors[field] ?? state.errors?.[field] ?? [];
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    const formData = new FormData(event.currentTarget);
    const validation = leadSchema.safeParse({
      fullName: formData.get("fullName"),
      workEmail: formData.get("workEmail"),
      companyWebsite: formData.get("companyWebsite"),
      serviceNeeded: formData.get("serviceNeeded"),
      estimatedBudget: formData.get("estimatedBudget"),
      projectBrief: formData.get("projectBrief"),
      website_url: formData.get("website_url"),
    });

    if (!validation.success) {
      event.preventDefault();
      setClientErrors(getLeadFieldErrors(validation.error));
      return;
    }

    setClientErrors({});
  }

  return (
    <form
      action={formAction}
      className="space-y-6"
      noValidate
      onChange={() => setClientErrors({})}
      onSubmit={handleSubmit}
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            className="block text-sm font-medium text-brand-black"
            htmlFor="fullName"
          >
            Full name
          </label>
          <input
            aria-describedby={errorsFor("fullName").length ? "fullName-error" : undefined}
            aria-invalid={errorsFor("fullName").length > 0}
            autoComplete="name"
            className="form-field"
            id="fullName"
            maxLength={100}
            minLength={2}
            name="fullName"
            required
            type="text"
          />
          <FieldErrors errors={errorsFor("fullName")} id="fullName-error" />
        </div>

        <div>
          <label
            className="block text-sm font-medium text-brand-black"
            htmlFor="workEmail"
          >
            Work email
          </label>
          <input
            aria-describedby={errorsFor("workEmail").length ? "workEmail-error" : undefined}
            aria-invalid={errorsFor("workEmail").length > 0}
            autoComplete="email"
            className="form-field"
            id="workEmail"
            maxLength={254}
            name="workEmail"
            required
            type="email"
          />
          <FieldErrors errors={errorsFor("workEmail")} id="workEmail-error" />
        </div>
      </div>

      <div>
        <label
          className="block text-sm font-medium text-brand-black"
          htmlFor="companyWebsite"
        >
          Company or website <span className="text-muted-foreground">(optional)</span>
        </label>
        <input
          aria-describedby={
            errorsFor("companyWebsite").length
              ? "companyWebsite-error"
              : undefined
          }
          aria-invalid={errorsFor("companyWebsite").length > 0}
          autoComplete="organization"
          className="form-field"
          id="companyWebsite"
          maxLength={200}
          name="companyWebsite"
          type="text"
        />
        <FieldErrors
          errors={errorsFor("companyWebsite")}
          id="companyWebsite-error"
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            className="block text-sm font-medium text-brand-black"
            htmlFor="serviceNeeded"
          >
            Service needed
          </label>
          <select
            aria-describedby={
              errorsFor("serviceNeeded").length
                ? "serviceNeeded-error"
                : undefined
            }
            aria-invalid={errorsFor("serviceNeeded").length > 0}
            className="form-field"
            defaultValue=""
            id="serviceNeeded"
            name="serviceNeeded"
            required
          >
            <option disabled value="">
              Choose a service
            </option>
            {LEAD_SERVICE_OPTIONS.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
          <FieldErrors
            errors={errorsFor("serviceNeeded")}
            id="serviceNeeded-error"
          />
        </div>

        <div>
          <label
            className="block text-sm font-medium text-brand-black"
            htmlFor="estimatedBudget"
          >
            Estimated budget
          </label>
          <select
            aria-describedby={
              errorsFor("estimatedBudget").length
                ? "estimatedBudget-error"
                : undefined
            }
            aria-invalid={errorsFor("estimatedBudget").length > 0}
            className="form-field"
            defaultValue=""
            id="estimatedBudget"
            name="estimatedBudget"
            required
          >
            <option disabled value="">
              Choose a budget range
            </option>
            {LEAD_BUDGET_OPTIONS.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
          <FieldErrors
            errors={errorsFor("estimatedBudget")}
            id="estimatedBudget-error"
          />
        </div>
      </div>

      <div>
        <label
          className="block text-sm font-medium text-brand-black"
          htmlFor="projectBrief"
        >
          Tell us about your project
        </label>
        <textarea
          aria-describedby={
            errorsFor("projectBrief").length ? "projectBrief-error" : undefined
          }
          aria-invalid={errorsFor("projectBrief").length > 0}
          className="form-field min-h-36 resize-y"
          id="projectBrief"
          maxLength={5000}
          minLength={20}
          name="projectBrief"
          required
          rows={6}
        />
        <FieldErrors
          errors={errorsFor("projectBrief")}
          id="projectBrief-error"
        />
      </div>

      <div
        aria-hidden="true"
        className="hidden"
      >
        <label htmlFor="website_url">Leave this field empty</label>
        <input
          autoComplete="off"
          id="website_url"
          name="website_url"
          tabIndex={-1}
          type="text"
        />
      </div>

      {state.message && (
        <p
          aria-live="polite"
          className={`rounded-lg px-4 py-3 text-sm ${
            state.success
              ? "bg-emerald-50 text-emerald-900"
              : "bg-red-50 text-red-900"
          }`}
          role={state.success ? "status" : "alert"}
        >
          {state.message}
        </p>
      )}

      <button
        className="pill-button bg-brand-orange text-brand-black hover:bg-brand-orange/85 disabled:cursor-not-allowed disabled:opacity-60"
        disabled={isPending}
        type="submit"
      >
        {isPending ? "Sending..." : "Send project inquiry"}
      </button>
    </form>
  );
}
