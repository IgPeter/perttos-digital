"use client";

import { useState } from "react";
import { AppShowcaseCard } from "@/components/features/AppShowcaseCard";
import type { CaseStudy } from "@/types/content";

type FilterValue = "all" | "web" | "mobile" | "growth-sales";

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All" },
  { value: "web", label: "Web Apps" },
  { value: "mobile", label: "Mobile Apps" },
  { value: "growth-sales", label: "Growth & Sales" },
];

export function CaseStudyFilter({
  caseStudies,
}: {
  caseStudies: CaseStudy[];
}) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");
  const filteredCaseStudies =
    activeFilter === "all"
      ? caseStudies
      : caseStudies.filter((caseStudy) =>
          activeFilter === "growth-sales"
            ? caseStudy.category === activeFilter
            : caseStudy.category === "app-development" &&
              caseStudy.platform === activeFilter,
        );

  return (
    <div className="space-y-8">
      <div
        aria-label="Filter case studies"
        className="flex flex-wrap gap-3"
        role="group"
      >
        {FILTERS.map(({ value, label }) => {
          const isActive = activeFilter === value;

          return (
            <button
              aria-pressed={isActive}
              className={`pill-button-compact border ${
                isActive
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-foreground hover:bg-muted"
              }`}
              key={value}
              onClick={() => setActiveFilter(value)}
              type="button"
            >
              {label}
            </button>
          );
        })}
      </div>

      {filteredCaseStudies.length > 0 ? (
        <ul className="grid gap-6 md:grid-cols-2">
          {filteredCaseStudies.map((caseStudy) => (
            <li key={caseStudy.slug}>
              <AppShowcaseCard caseStudy={caseStudy} />
            </li>
          ))}
        </ul>
      ) : (
        <p aria-live="polite" className="rounded-xl bg-muted p-6 text-muted-foreground">
          No case studies found for this category.
        </p>
      )}
    </div>
  );
}
