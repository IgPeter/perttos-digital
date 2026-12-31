"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const navigationLinks = [
  { href: "/work", label: "Work" },
  { href: "/#services", label: "Services" },
  { href: "/blog", label: "Insights" },
];

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          aria-label="Perttos Digital home"
          className="flex items-center gap-2 text-lg font-bold tracking-tight text-brand-black"
          href="/"
          onClick={closeMenu}
        >
          <Image
            alt="Perttos Digital logo"
            className="rounded-md object-cover"
            height={32}
            priority
            src="/images/pd_logo.jpeg"
            width={32}
          />
          <span>
            Perttos <span className="text-brand-orange-text">Digital</span>
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {navigationLinks.map(({ href, label }) => (
            <Link
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-brand-orange-text"
              href={href}
              key={label}
            >
              {label}
            </Link>
          ))}
          <Link
            className="pill-button bg-brand-orange text-brand-black hover:bg-brand-orange/85"
            href="/contact"
          >
            Start a Project
          </Link>
        </nav>

        <button
          aria-controls="mobile-navigation"
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          className="inline-flex size-10 items-center justify-center rounded-lg border border-border text-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange md:hidden"
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
          type="button"
        >
          <svg
            aria-hidden="true"
            className="size-5"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="1.8"
            viewBox="0 0 24 24"
          >
            {isMenuOpen ? (
              <path d="m6 6 12 12M18 6 6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      <div
        className={`border-t border-border bg-background px-4 pb-5 pt-3 sm:px-6 ${
          isMenuOpen ? "block" : "hidden"
        } md:hidden`}
        id="mobile-navigation"
      >
        <nav aria-label="Mobile navigation" className="mx-auto max-w-6xl">
          <ul className="space-y-1">
            {navigationLinks.map(({ href, label }) => (
              <li key={label}>
                <Link
                  className="block rounded-lg px-3 py-3 text-base font-medium text-foreground hover:bg-muted hover:text-brand-orange-text"
                  href={href}
                  onClick={closeMenu}
                >
                  {label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link
                className="pill-button block w-full bg-brand-orange text-center text-brand-black hover:bg-brand-orange/85"
                href="/contact"
                onClick={closeMenu}
              >
                Start a Project
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
