import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/site";

const footerLinks = [
  { href: "/work", label: "Work" },
  { href: "/#services", label: "Services" },
  { href: "/blog", label: "Insights" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-brand-black-soft bg-brand-black text-zinc-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-3 lg:px-8">
        <div>
          <Link
            className="text-lg font-bold tracking-tight text-white"
            href="/"
          >
            Perttos <span className="text-brand-orange">Digital</span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-zinc-400">
            We build web and mobile products and help ambitious businesses grow
            their traffic, conversions, and sales.
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="text-sm font-semibold text-white">Explore</h2>
          <ul className="mt-4 space-y-3">
            {footerLinks.map(({ href, label }) => (
              <li key={label}>
                <Link
                  className="text-sm text-zinc-400 transition-colors hover:text-brand-orange"
                  href={href}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold text-white">Start a conversation</h2>
          <a
            className="mt-4 inline-block text-sm text-zinc-400 underline-offset-4 transition-colors hover:text-brand-orange hover:underline"
            href={`mailto:${CONTACT_EMAIL}`}
          >
            {CONTACT_EMAIL}
          </a>
        </div>
      </div>

      <div className="border-t border-brand-black-soft">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-zinc-500 sm:px-6 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p>© Perttos Digital. All rights reserved.</p>
          <p>Built for businesses ready to move forward.</p>
        </div>
      </div>
    </footer>
  );
}
