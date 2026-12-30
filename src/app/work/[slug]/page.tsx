import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ProjectGallery } from "@/components/features/ProjectGallery";
import {
  getAllCaseStudies,
  getCaseStudyBySlug,
} from "@/lib/content";

type CaseStudyPageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const caseStudies = await getAllCaseStudies();
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: Pick<CaseStudyPageProps, "params">): Promise<Metadata> {
  const { slug } = await params;
  const caseStudy = await getCaseStudyBySlug(slug);

  if (!caseStudy) {
    notFound();
  }

  return {
    title: `${caseStudy.title} | Perttos Digital`,
    description: caseStudy.summary,
    openGraph: {
      title: caseStudy.title,
      description: caseStudy.summary,
      type: "article",
      publishedTime: caseStudy.publishedAt,
    },
  };
}

function CaseStudyLoading() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading case study"
      className="space-y-8"
      role="status"
    >
      <p className="text-sm text-muted-foreground">Loading case study...</p>
      <div className="h-64 animate-pulse rounded-xl bg-muted sm:h-96" />
      <div className="space-y-3">
        <div className="h-6 w-1/3 animate-pulse rounded bg-muted" />
        <div className="h-20 animate-pulse rounded-xl bg-muted" />
      </div>
    </div>
  );
}

async function CaseStudyContent({
  params,
}: Pick<CaseStudyPageProps, "params">) {
  const { slug } = await params;
  const caseStudy = await getCaseStudyBySlug(slug);

  if (!caseStudy) {
    notFound();
  }

  return (
    <>
      <Link
        className="text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        href="/work"
      >
        Back to selected work
      </Link>

      <article className="mt-10">
        <header className="border-b border-border pb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            {caseStudy.category === "app-development"
              ? "App Development"
              : "Growth & Sales"}
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            {caseStudy.title}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            {caseStudy.client}
          </p>
          <p className="mt-5 max-w-3xl text-lg leading-8">
            {caseStudy.summary}
          </p>
          <time
            className="mt-5 block text-sm text-muted-foreground"
            dateTime={caseStudy.publishedAt}
          >
            {caseStudy.publishedAt}
          </time>
        </header>

        <ProjectGallery
          gallery={caseStudy.gallery}
          mobileGallery={caseStudy.mobileGallery}
          platform={caseStudy.platform}
          title={caseStudy.title}
        />

        <section aria-labelledby="project-results" className="py-8">
          <h2 className="text-xl font-semibold" id="project-results">
            Project results
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {caseStudy.metrics.map((metric) => (
              <li
                className="rounded-xl border border-border bg-card p-5 font-medium"
                key={metric}
              >
                {metric}
              </li>
            ))}
          </ul>
        </section>

        <div className="space-y-5 leading-8 text-foreground [&_a]:font-medium [&_a]:underline [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-semibold [&_li]:ml-6 [&_ol]:list-decimal [&_p]:text-muted-foreground [&_ul]:list-disc">
          <MDXRemote source={caseStudy.body} />
        </div>
      </article>
    </>
  );
}

export default function CaseStudyPage({ params }: CaseStudyPageProps) {
  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-16 sm:py-24">
      <Suspense fallback={<CaseStudyLoading />}>
        <CaseStudyContent params={params} />
      </Suspense>
    </main>
  );
}
