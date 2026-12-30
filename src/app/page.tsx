import Image from "next/image";
import Link from "next/link";
import { getAllCaseStudies, sortFeaturedCaseStudies } from "@/lib/content";

const servicePillars = [
  {
    number: "01",
    title: "Web & Mobile Application Development",
    description:
      "From a focused MVP to a dependable platform, we design and engineer products around the way your customers and team work.",
    deliverables: [
      "Product discovery and technical planning",
      "Responsive web applications and mobile experiences",
      "Integrations, automation, and ongoing improvements",
    ],
  },
  {
    number: "02",
    title: "Traffic Growth & Conversion Optimization",
    description:
      "Turn qualified attention into sustainable demand with a practical mix of search strategy, analytics, and conversion improvements.",
    deliverables: [
      "Technical SEO and content growth strategy",
      "Conversion research and landing-page optimization",
      "Measurement plans tied to leads and sales",
    ],
  },
];

export default async function HomePage() {
  const featuredCaseStudies = sortFeaturedCaseStudies(
    (await getAllCaseStudies()).filter((caseStudy) => caseStudy.featured),
  )
    .slice(0, 3);
  
    const featuredProject = featuredCaseStudies.find(
    (caseStudy) => caseStudy.coverImage,
  );

  return (
    <main className="flex-1">
      <section className="border-b border-border bg-gradient-to-b from-background to-muted">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)] lg:items-center lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-orange-strong">
              Digital products. Measurable growth.
            </p>
            <h1 className="mt-5 max-w-2xl text-balance text-5xl font-semibold tracking-tight text-brand-black sm:text-6xl lg:text-7xl">
              Build what&apos;s next. Grow what matters.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
              Perttos Digital helps ambitious businesses build thoughtful web
              and mobile products, attract the right audience, and turn more
              visits into customers.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                className="pill-button bg-brand-orange text-brand-black hover:bg-brand-orange/85"
                href="/contact"
              >
                Book a Consultation
              </Link>
              <Link
                className="pill-button border border-border bg-background text-foreground hover:border-brand-orange hover:bg-accent"
                href="/work"
              >
                View Selected Work
              </Link>
            </div>
          </div>

          {featuredProject?.coverImage ? (
            <Link
              aria-label={`View featured project: ${featuredProject.title}`}
              className="group relative isolate block aspect-[4/3] overflow-hidden rounded-3xl border border-border bg-brand-black shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange"
              href={`/work/${featuredProject.slug}`}
            >
              <figure className="absolute inset-0">
                <Image
                  alt={`${featuredProject.title} interface preview`}
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  fill
                  preload
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  src={featuredProject.coverImage}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-brand-black/95 via-brand-black/30 to-transparent"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <span className="inline-flex rounded-full bg-brand-orange px-3 py-1 text-xs font-semibold text-brand-black">
                    Featured project
                  </span>
                  <p className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    {featuredProject.title}
                  </p>
                  <p className="mt-1 text-sm text-zinc-200">
                    {featuredProject.client}
                  </p>
                </figcaption>
              </figure>
            </Link>
          ) : (
            <aside className="surface-card surface-card-content">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                One partner, connected work
              </p>
              <div className="mt-7 space-y-6">
                <div>
                  <h2 className="text-xl font-semibold text-brand-black">
                    Product engineering
                  </h2>
                  <p className="mt-2 leading-7 text-muted-foreground">
                    Ship useful digital products with a clear technical
                    foundation.
                  </p>
                </div>
                <div className="border-t border-border pt-6">
                  <h2 className="text-xl font-semibold text-brand-black">
                    Growth and sales
                  </h2>
                  <p className="mt-2 leading-7 text-muted-foreground">
                    Connect discovery, user experience, and conversion to
                    business outcomes.
                  </p>
                </div>
              </div>
            </aside>
          )}
        </div>
      </section>

      <section
        aria-labelledby="services-heading"
        className="py-20 sm:py-24"
        id="services"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <header className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-orange-strong">
              What we do
            </p>
            <h2
              className="mt-4 text-3xl font-semibold tracking-tight text-brand-black sm:text-4xl"
              id="services-heading"
            >
              The right work for your next stage.
            </h2>
            <p className="mt-4 text-lg leading-8 text-muted-foreground">
              Bring us a product challenge, a growth goal, or the opportunity to
              connect the two.
            </p>
          </header>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {servicePillars.map((service) => (
              <article
                className="surface-card surface-card-content"
                key={service.number}
              >
                <p className="text-sm font-semibold text-muted-foreground">
                  {service.number} / Service
                </p>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight text-brand-black">
                  {service.title}
                </h3>
                <p className="mt-4 leading-7 text-muted-foreground">
                  {service.description}
                </p>
                <ul className="mt-6 space-y-3">
                  {service.deliverables.map((deliverable) => (
                    <li
                      className="flex gap-3 text-sm leading-6 text-foreground"
                      key={deliverable}
                    >
                      <span aria-hidden="true" className="font-semibold text-brand-orange-text">
                        +
                      </span>
                      {deliverable}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-muted py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <header className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-orange-strong">
                Selected work
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-brand-black sm:text-4xl">
                Built with purpose. Measured by outcomes.
              </h2>
            </header>
            <Link
              className="text-sm font-semibold text-brand-black underline-offset-4 hover:text-brand-orange-text hover:underline"
              href="/work"
            >
              Explore all case studies
            </Link>
          </div>

          {featuredCaseStudies.length > 0 ? (
            <ul className="mt-10 grid gap-6 lg:grid-cols-3">
              {featuredCaseStudies.map((caseStudy) => (
                <li key={caseStudy.slug}>
                  <article className="surface-card flex h-full flex-col">
                    {caseStudy.coverImage ? (
                      <Link
                        aria-label={`View ${caseStudy.title}`}
                        className="relative block aspect-video bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
                        href={`/work/${caseStudy.slug}`}
                      >
                        <Image
                          alt={`${caseStudy.title} project preview`}
                          className="object-cover"
                          fill
                          sizes="(max-width: 1023px) calc(100vw - 2rem), (max-width: 1216px) 30vw, 368px"
                          src={caseStudy.coverImage}
                        />
                      </Link>
                    ) : null}
                    <div className="surface-card-content flex flex-1 flex-col">
                      <p className="text-sm font-semibold text-muted-foreground">
                        {caseStudy.category === "app-development"
                          ? "App Development"
                          : "Growth & Sales"}
                      </p>
                      <h3 className="mt-3 text-xl font-semibold tracking-tight text-brand-black">
                        <Link
                          className="underline-offset-4 hover:text-brand-orange-text hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange"
                          href={`/work/${caseStudy.slug}`}
                        >
                          {caseStudy.title}
                        </Link>
                      </h3>
                      <p className="mt-2 text-sm text-muted-foreground">
                        {caseStudy.client}
                      </p>
                      <p className="mt-4 flex-1 text-sm leading-6 text-muted-foreground">
                        {caseStudy.summary}
                      </p>
                      {caseStudy.metrics[0] && (
                        <p className="mt-5 border-t border-border pt-4 text-sm font-semibold text-brand-black">
                          {caseStudy.metrics[0]}
                        </p>
                      )}
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-8 rounded-xl border border-border bg-card p-6 text-muted-foreground">
              Featured case studies are coming soon.
            </p>
          )}
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 rounded-3xl bg-brand-black px-6 py-10 text-white sm:px-10 sm:py-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-orange">
              Your next move starts here
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Have a challenge worth solving?
            </h2>
            <p className="mt-3 leading-7 text-zinc-300">
              Tell us where you want to go. We&apos;ll help you find a practical
              path forward.
            </p>
          </div>
          <Link
            className="pill-button shrink-0 bg-brand-orange text-brand-black hover:bg-brand-orange/85"
            href="/contact"
          >
            Start a Project
          </Link>
        </div>
      </section>
    </main>
  );
}
