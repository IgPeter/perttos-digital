import type { Metadata } from "next";
import { CaseStudyFilter } from "@/components/features/CaseStudyFilter";
import { getAllCaseStudies } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our Work | Perttos Digital",
  description:
    "Explore Perttos Digital case studies across app development, growth, and sales.",
};

export default async function WorkPage() {
  const caseStudies = await getAllCaseStudies();

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <header className="mb-12 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          Selected work
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
          Results built around real business goals.
        </h1>
        <p className="mt-5 text-lg leading-8 text-muted-foreground">
          Explore how thoughtful product development and growth work can turn
          business challenges into measurable progress.
        </p>
      </header>

      <CaseStudyFilter caseStudies={caseStudies} />
    </main>
  );
}
