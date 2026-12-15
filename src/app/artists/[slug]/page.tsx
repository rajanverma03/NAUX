import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ARTISTS } from "@/data/artists";
import { getArtistBySlug, getSongsForArtist } from "@/services/catalog";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SongRow } from "@/components/music/SongRow";

export function generateStaticParams() {
  return ARTISTS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const artist = getArtistBySlug(slug);
  if (!artist) return { title: "Artist Not Found" };
  return {
    title: artist.name,
    description: artist.bio,
  };
}

export default async function ArtistPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const artist = getArtistBySlug(slug);

  if (!artist) {
    notFound();
  }

  const songs = getSongsForArtist(artist.name);

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)]">
      <SiteHeader />

      <main className="mx-auto max-w-4xl px-6 py-10 md:px-10">
        <nav className="flex items-center gap-2 text-xs uppercase tracking-wider text-[var(--text-muted)]">
          <Link href="/" className="hover:text-[var(--text-primary)]">
            Home
          </Link>
          <span>/</span>
          <Link href="/songs" className="hover:text-[var(--text-primary)]">
            Explore Music
          </Link>
          <span>/</span>
          <span className="font-semibold text-[var(--text-primary)]">{artist.name}</span>
        </nav>

        <div className="mt-6 flex items-center gap-2.5">
          <span className="rounded-full bg-[var(--brand-primary)] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--brand-primary-foreground)]">
            {artist.language}
          </span>
          <span className="text-sm text-[var(--text-secondary)]">
            {songs.length} {songs.length === 1 ? "song" : "songs"} in catalog
          </span>
        </div>

        <h1 className="mt-4 font-display text-[44px] font-bold uppercase leading-[0.9] text-[var(--text-primary)] md:text-[clamp(48px,5.5vw,84px)]">
          {artist.name}
        </h1>

        <p className="mt-4 max-w-2xl text-lg text-[var(--text-secondary)] md:text-xl">
          {artist.bio}
        </p>

        {songs.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[var(--border-default)] bg-white p-8 text-center">
            <p className="font-display text-2xl uppercase text-[var(--text-primary)]">
              No tracks in catalog yet
            </p>
            <Link
              href="/songs"
              className="mt-4 inline-block text-sm font-semibold text-[var(--text-primary)] underline decoration-[var(--brand-primary)] decoration-2"
            >
              Explore all collections →
            </Link>
          </div>
        ) : (
          <ol className="mt-8 flex flex-col">
            {songs.map((song, idx) => (
              <SongRow key={song.id} song={song} index={idx} queueContext={songs} />
            ))}
          </ol>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
