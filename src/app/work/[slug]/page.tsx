import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import {
  getAllCaseStudies,
  getCaseStudyBySlug,
} from "@/lib/content";

type CaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const caseStudies = await getAllCaseStudies();
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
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

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const caseStudy = await getCaseStudyBySlug(slug);

  if (!caseStudy) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-16 sm:py-24">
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
    </main>
  );
}
