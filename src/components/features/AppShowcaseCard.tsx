import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "@/types/content";

export function AppShowcaseCard({ caseStudy }: { caseStudy: CaseStudy }) {
  return (
    <article className="surface-card flex h-full flex-col">
      {caseStudy.coverImage ? (
        <Link
          aria-label={`View ${caseStudy.title}`}
          className="relative block aspect-video bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          href={`/work/${caseStudy.slug}`}
        >
          <Image
            alt={`${caseStudy.title} project preview`}
            className="object-cover"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            src={caseStudy.coverImage}
          />
        </Link>
      ) : null}

      <div className="surface-card-content flex flex-1 flex-col">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-semibold text-muted-foreground">
            {caseStudy.category === "app-development"
              ? "App Development"
              : "Growth & Sales"}
          </p>
          {caseStudy.mobileGallery && caseStudy.mobileGallery.length > 0 ? (
            <span className="rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
              Desktop + Mobile
            </span>
          ) : null}
        </div>

        <h2 className="mt-3 text-2xl font-semibold tracking-tight">
          <Link
            className="rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            href={`/work/${caseStudy.slug}`}
          >
            {caseStudy.title}
          </Link>
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">{caseStudy.client}</p>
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
      </div>
    </article>
  );
}
