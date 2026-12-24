"use client";

import Link from "next/link";
import { useState } from "react";
import type { CaseStudy, CaseStudyCategory } from "@/types/content";

type FilterValue = CaseStudyCategory | "all";

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All" },
  { value: "app-development", label: "App Development" },
  { value: "growth-sales", label: "Growth & Sales" },
];

function getCategoryLabel(category: CaseStudyCategory): string {
  return category === "app-development" ? "App Development" : "Growth & Sales";
}

export function CaseStudyFilter({
  caseStudies,
}: {
  caseStudies: CaseStudy[];
}) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");
  const filteredCaseStudies =
    activeFilter === "all"
      ? caseStudies
      : caseStudies.filter((caseStudy) => caseStudy.category === activeFilter);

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
              className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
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
              <article className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
                <p className="text-sm font-semibold text-muted-foreground">
                  {getCategoryLabel(caseStudy.category)}
                </p>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight">
                  <Link
                    className="rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                    href={`/work/${caseStudy.slug}`}
                  >
                    {caseStudy.title}
                  </Link>
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  {caseStudy.client}
                </p>
                <p className="mt-4 leading-7 text-muted-foreground">
                  {caseStudy.summary}
                </p>

                <ul
                  aria-label="Project results"
                  className="mt-6 space-y-2 border-t border-border pt-5"
                >
                  {caseStudy.metrics.map((metric) => (
                    <li className="text-sm font-medium" key={metric}>
                      {metric}
                    </li>
                  ))}
                </ul>

                <time
                  className="mt-auto pt-6 text-sm text-muted-foreground"
                  dateTime={caseStudy.publishedAt}
                >
                  {caseStudy.publishedAt}
                </time>
              </article>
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
