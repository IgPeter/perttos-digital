import type { Metadata } from "next";
import { LeadForm } from "@/components/features/LeadForm";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Start a Project | Perttos Digital",
  description:
    "Tell Perttos Digital about your project and get a thoughtful next step from our team.",
};

export default function ContactPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <header className="max-w-xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-orange-strong">
            Start a conversation
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-brand-black sm:text-5xl">
            Tell us what you want to make possible.
          </h1>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">
            Share a little about your goals. We&apos;ll review your brief and
            follow up with a practical next step.
          </p>
          <p className="mt-8 text-sm text-muted-foreground">
            Prefer email?{" "}
            <a
              className="font-medium text-brand-black underline decoration-brand-orange underline-offset-4 hover:text-brand-orange-text"
              href={`mailto:${CONTACT_EMAIL}`}
            >
              {CONTACT_EMAIL}
            </a>
          </p>
        </header>

        <section
          aria-label="Project inquiry form"
          className="surface-card surface-card-content"
        >
          <LeadForm />
        </section>
      </div>
    </main>
  );
}
