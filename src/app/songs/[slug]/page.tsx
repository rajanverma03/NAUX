import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { COLLECTIONS } from "@/data/collections";
import { getCollectionBySlug, getSongsForCollection } from "@/services/catalog";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CollectionDetailClient } from "@/components/collections/CollectionDetailClient";

export function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);
  if (!collection) {
    return { title: "Collection Not Found" };
  }
  return {
    title: collection.title,
    description: collection.description,
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);

  if (!collection) {
    notFound();
  }

  const songs = getSongsForCollection(collection.id);

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)]">
      <SiteHeader />

      <main className="mx-auto max-w-4xl px-6 py-10 md:px-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs uppercase tracking-wider text-[var(--text-muted)]">
          <Link href="/" className="hover:text-[var(--text-primary)]">
            Home
          </Link>
          <span>/</span>
          <Link href="/songs" className="hover:text-[var(--text-primary)]">
            Explore Music
          </Link>
          <span>/</span>
          <span className="font-semibold text-[var(--text-primary)]">{collection.title}</span>
        </nav>

        <div className="mt-6 flex items-center gap-2.5">
          <span className="rounded-full bg-[var(--brand-primary)] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--brand-primary-foreground)]">
            {collection.language}
          </span>
          <span className="text-sm text-[var(--text-secondary)]">
            {songs.length} {songs.length === 1 ? "song" : "songs"}
          </span>
        </div>

        <h1 className="mt-4 font-display text-[44px] font-bold uppercase leading-[0.9] text-[var(--text-primary)] md:text-[clamp(48px,5.5vw,84px)]">
          {collection.title}
        </h1>

        <p className="mt-4 max-w-2xl text-lg text-[var(--text-secondary)] md:text-xl">
          {collection.description}
        </p>

        <CollectionDetailClient collection={collection} songs={songs} />

        <p className="mt-8 text-sm text-[var(--text-muted)]">
          Songs play through YouTube&apos;s official uploads. DESI AUX starts each
          track from its best part and cues the next song automatically.
        </p>
      </main>

      <SiteFooter />
    </div>
  );
}
