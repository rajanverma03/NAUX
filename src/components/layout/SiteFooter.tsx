import React from "react";
import Link from "next/link";
import { BRAND_CONFIG } from "@/config/brand";

export function SiteFooter() {
  return (
    <footer className="hidden border-t border-[var(--border-default)] bg-[var(--bg-card)] md:block">
      <div className="mx-auto max-w-6xl px-6 py-12 md:px-10">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-display text-2xl font-extrabold tracking-tight text-[var(--text-primary)]"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--brand-primary)] text-xs font-extrabold text-[var(--brand-primary-foreground)]">
                DA
              </span>
              {BRAND_CONFIG.shortName}
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
              {BRAND_CONFIG.description}
            </p>
            <p className="mt-4 text-xs text-[var(--text-muted)]">
              Exclusively Hindi &amp; Bhojpuri · Plays via official YouTube uploads.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[var(--text-primary)]">
              Hindi Music
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
              <li>
                <Link href="/songs/hindi-dance" className="hover:text-[var(--text-primary)]">
                  Hindi Dance Hits
                </Link>
              </li>
              <li>
                <Link href="/songs/bollywood-party" className="hover:text-[var(--text-primary)]">
                  Bollywood Party Songs
                </Link>
              </li>
              <li>
                <Link href="/songs/hindi-retro" className="hover:text-[var(--text-primary)]">
                  Hindi Retro Classics
                </Link>
              </li>
              <li>
                <Link href="/songs/hindi-hiphop" className="hover:text-[var(--text-primary)]">
                  Hindi Desi Hip-Hop
                </Link>
              </li>
              <li>
                <Link href="/songs?lang=hindi" className="font-semibold text-[var(--text-primary)] underline decoration-[var(--brand-primary)] decoration-2 underline-offset-4">
                  All Hindi Collections →
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[var(--text-primary)]">
              Bhojpuri Music
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
              <li>
                <Link href="/songs/bhojpuri-party" className="hover:text-[var(--text-primary)]">
                  Bhojpuri Party Songs
                </Link>
              </li>
              <li>
                <Link href="/songs/bhojpuri-dj" className="hover:text-[var(--text-primary)]">
                  Bhojpuri DJ Hits
                </Link>
              </li>
              <li>
                <Link href="/songs/bhojpuri-wedding" className="hover:text-[var(--text-primary)]">
                  Bhojpuri Wedding Songs
                </Link>
              </li>
              <li>
                <Link href="/songs/bhojpuri-holi" className="hover:text-[var(--text-primary)]">
                  Bhojpuri Holi Songs
                </Link>
              </li>
              <li>
                <Link href="/songs?lang=bhojpuri" className="font-semibold text-[var(--text-primary)] underline decoration-[var(--brand-primary)] decoration-2 underline-offset-4">
                  All Bhojpuri Collections →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-default)] pt-6 text-xs text-[var(--text-muted)]">
          <p>{BRAND_CONFIG.copyright}</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/songs" className="hover:text-[var(--text-primary)]">
              Explore Songs
            </Link>
            <Link href="/search" className="hover:text-[var(--text-primary)]">
              Search
            </Link>
            <Link href="/about" className="hover:text-[var(--text-primary)]">
              About
            </Link>
            <Link href="/privacy" className="hover:text-[var(--text-primary)]">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[var(--text-primary)]">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
