import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getAllCollectionsWithCounts } from "@/services/catalog";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ExploreSongsClient } from "@/components/collections/ExploreSongsClient";

export const metadata: Metadata = {
  title: "Explore Music",
  description: "The songs for every mood, moment and celebration. Exclusively Hindi and Bhojpuri.",
};

export default function ExploreSongsPage() {
  const collections = getAllCollectionsWithCounts();

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)]">
      <SiteHeader />

      <main className="mx-auto max-w-4xl px-6 py-10 md:px-10">
        <h1 className="mt-4 font-display text-[44px] font-bold uppercase leading-[0.9] text-[var(--text-primary)] md:text-[clamp(48px,5.5vw,84px)]">
          EXPLORE MUSIC
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-[var(--text-secondary)] md:text-xl">
          The songs for every mood, moment and celebration.
        </p>

        <Suspense fallback={<div className="mt-8 text-[var(--text-muted)]">Loading collections...</div>}>
          <ExploreSongsClient collections={collections} />
        </Suspense>

        <div className="mt-10">
          <Link
            href="/#build-your-set"
            className="inline-flex rounded-full bg-[var(--brand-primary)] px-8 py-4 font-display text-xl font-bold uppercase tracking-wide text-[var(--brand-primary-foreground)] shadow-sm transition hover:bg-[var(--brand-primary-hover)]"
          >
            BUILD YOUR SET →
          </Link>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
