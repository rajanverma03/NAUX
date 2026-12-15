import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ARTISTS } from "@/data/artists";
import { BRAND_CONFIG } from "@/config/brand";
import { getAllCollectionsWithCounts } from "@/services/catalog";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { BuildYourSet } from "@/components/home/BuildYourSet";
import { MobileHomeClient } from "@/components/home/MobileHomeClient";

export default function HomePage() {
  const allCollections = getAllCollectionsWithCounts();
  const hindiCollections = getAllCollectionsWithCounts("hindi").slice(0, 6);
  const bhojpuriCollections = getAllCollectionsWithCounts("bhojpuri").slice(0, 6);
  const hindiArtists = ARTISTS.filter((a) => a.language === "hindi");
  const bhojpuriArtists = ARTISTS.filter((a) => a.language === "bhojpuri");

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)]">
      <SiteHeader />

      <main>
        {/* Hero Section */}
        <section className="mx-auto max-w-6xl px-6 pb-12 pt-12 md:px-10 md:pt-20">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full border border-[var(--text-primary)] bg-[var(--text-primary)] px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-white">
              HINDI
            </span>
            <span className="rounded-full border border-[var(--text-primary)] bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[var(--text-primary)]">
              BHOJPURI
            </span>
            <span className="text-xs uppercase tracking-widest text-[var(--text-muted)]">
              · {BRAND_CONFIG.tagline}
            </span>
          </div>

          <h1 className="mt-6 font-display text-[52px] uppercase leading-[0.88] tracking-wide text-[var(--text-primary)] sm:text-[72px] md:text-[clamp(72px,9vw,124px)]">
            {BRAND_CONFIG.heroHeading}
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--text-secondary)] md:text-2xl">
            {BRAND_CONFIG.heroSubheading}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="#build-your-set"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--text-primary)] px-8 py-4 font-display text-xl uppercase tracking-wide text-white transition hover:opacity-90 md:text-2xl"
            >
              BUILD YOUR SET →
            </Link>
            <Link
              href="/songs"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[var(--text-primary)] bg-white px-8 py-4 font-display text-xl uppercase tracking-wide text-[var(--text-primary)] transition hover:bg-[var(--text-primary)] hover:text-white md:text-2xl"
            >
              EXPLORE SONGS
            </Link>
          </div>
        </section>

        {/* Mobile-First Card Grid (design 1.png + design 2.png) */}
        <MobileHomeClient collections={allCollections} />

        {/* Interactive Build Your Set */}
        <div className="border-t border-[var(--border-default)]">
          <BuildYourSet />
        </div>

        {/* Featured Hindi Collections */}
        <section className="border-t border-white/10">
          <div className="mx-auto max-w-6xl px-6 py-14 md:px-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-display text-sm uppercase tracking-widest text-lime">
                  CURATED FOR YOU
                </p>
                <h2 className="mt-1 font-display text-4xl uppercase leading-none md:text-5xl">
                  HINDI COLLECTIONS
                </h2>
              </div>
              <Link
                href="/songs?lang=hindi"
                className="inline-flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wider text-lime hover:underline"
              >
                View all Hindi <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {hindiCollections.map((col) => (
                <Link
                  key={col.id}
                  href={`/songs/${col.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-[var(--border-default)] bg-white p-5 transition hover:border-[var(--text-primary)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full border border-[var(--border-default)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                        Hindi
                      </span>
                      {col.badge && (
                        <span className="rounded-full bg-[var(--text-primary)] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white">
                          {col.badge}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-3 font-display text-2xl uppercase leading-tight text-[var(--text-primary)]">
                      {col.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[var(--text-secondary)]">{col.description}</p>
                  </div>
                  <p className="mt-4 text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
                    {col.songCount} {col.songCount === 1 ? "song" : "songs"} →
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Bhojpuri Collections */}
        <section className="border-t border-white/10">
          <div className="mx-auto max-w-6xl px-6 py-14 md:px-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-display text-sm uppercase tracking-widest text-lime">
                  PURE DESI ENERGY
                </p>
                <h2 className="mt-1 font-display text-4xl uppercase leading-none md:text-5xl">
                  BHOJPURI COLLECTIONS
                </h2>
              </div>
              <Link
                href="/songs?lang=bhojpuri"
                className="inline-flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wider text-lime hover:underline"
              >
                View all Bhojpuri <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {bhojpuriCollections.map((col) => (
                <Link
                  key={col.id}
                  href={`/songs/${col.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-[var(--border-default)] bg-white p-5 transition hover:border-[var(--text-primary)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full border border-[var(--border-default)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                        Bhojpuri
                      </span>
                      {col.badge && (
                        <span className="rounded-full bg-[var(--text-primary)] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white">
                          {col.badge}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-3 font-display text-2xl uppercase leading-tight text-[var(--text-primary)]">
                      {col.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[var(--text-secondary)]">{col.description}</p>
                  </div>
                  <p className="mt-4 text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
                    {col.songCount} {col.songCount === 1 ? "song" : "songs"} →
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Artists */}
        <section className="border-t border-white/10">
          <div className="mx-auto max-w-6xl px-6 py-14 md:px-10">
            <p className="font-display text-sm uppercase tracking-widest text-lime">
              ARTIST DISCOVERY
            </p>
            <h2 className="mt-1 font-display text-4xl uppercase leading-none md:text-5xl">
              FEATURED ARTISTS
            </h2>

            <div className="mt-8 space-y-8">
              <div>
                <h3 className="font-display text-xl uppercase tracking-wider text-[var(--text-secondary)]">
                  Hindi
                </h3>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {hindiArtists.map((artist) => (
                    <Link
                      key={artist.id}
                      href={`/artists/${artist.slug}`}
                      className="rounded-full border border-[var(--text-primary)] bg-white px-5 py-2.5 font-display text-base uppercase tracking-wide text-[var(--text-primary)] transition hover:bg-[var(--text-primary)] hover:text-white"
                    >
                      {artist.name}
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-display text-xl uppercase tracking-wider text-[var(--text-secondary)]">
                  Bhojpuri
                </h3>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {bhojpuriArtists.map((artist) => (
                    <Link
                      key={artist.id}
                      href={`/artists/${artist.slug}`}
                      className="rounded-full border border-[var(--text-primary)] bg-white px-5 py-2.5 font-display text-base uppercase tracking-wide text-[var(--text-primary)] transition hover:bg-[var(--text-primary)] hover:text-white"
                    >
                      {artist.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
