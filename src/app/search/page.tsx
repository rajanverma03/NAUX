"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { searchCatalog } from "@/services/catalog";
import { LanguageFilter } from "@/types/music";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SongRow } from "@/components/music/SongRow";

const SUGGESTIONS = [
  "Arijit Singh",
  "Pawan Singh",
  "Khesari Lal Yadav",
  "Kala Chashma",
  "Lollypop Lagelu",
  "Holi",
  "Retro",
];

export default function SearchPage() {
  const [input, setInput] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [language, setLanguage] = useState<LanguageFilter>("all");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(input);
    }, 200);
    return () => clearTimeout(timer);
  }, [input]);

  const results = searchCatalog(debouncedQuery, language);
  const hasQuery = debouncedQuery.trim().length > 0;
  const totalResults =
    results.songs.length + results.collections.length + results.artists.length;

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)]">
      <SiteHeader />

      <main className="mx-auto max-w-4xl px-6 py-10 md:px-10">
        <h1 className="font-display text-[44px] font-bold uppercase leading-[0.9] text-[var(--text-primary)] md:text-[clamp(48px,5.5vw,84px)]">
          SEARCH
        </h1>
        <p className="mt-3 text-base text-[var(--text-secondary)] md:text-lg">
          Find Hindi &amp; Bhojpuri songs, artists, and curated collections.
        </p>

        {/* Search Input */}
        <div className="relative mt-6">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="search"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Search songs, artists, or moods..."
            autoFocus
            className="w-full rounded-full border border-[var(--border-default)] bg-white py-4 pl-12 pr-12 text-lg text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--text-primary)] focus:outline-none"
          />
          {input && (
            <button
              type="button"
              onClick={() => setInput("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              aria-label="Clear search"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Language Filters */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {(["all", "hindi", "bhojpuri"] as const).map((lang) => {
            const active = language === lang;
            return (
              <button
                key={lang}
                type="button"
                onClick={() => setLanguage(lang)}
                className={`rounded-full border px-4 py-1.5 font-display text-base font-semibold uppercase tracking-wide transition ${
                  active
                    ? "border-[var(--brand-primary)] bg-[var(--brand-primary)] text-[var(--brand-primary-foreground)]"
                    : "border-[var(--border-default)] bg-white text-[var(--text-secondary)] hover:border-[var(--text-primary)]"
                }`}
              >
                {lang === "all" ? "All" : lang === "hindi" ? "Hindi" : "Bhojpuri"}
              </button>
            );
          })}
        </div>

        {/* Suggestions when empty */}
        {!hasQuery && (
          <div className="mt-10">
            <p className="font-display text-sm uppercase tracking-widest text-white/50">
              TRY SEARCHING FOR
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setInput(s)}
                  className="rounded-full border border-white/20 px-4 py-2 text-sm text-white/80 transition hover:border-lime hover:text-lime"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Results */}
        {hasQuery && totalResults === 0 && (
          <div className="mt-10 rounded-2xl border-2 border-white/15 p-10 text-center">
            <p className="font-display text-2xl uppercase text-white">
              No results for &ldquo;{debouncedQuery}&rdquo;
            </p>
            <p className="mt-2 text-sm text-white/55">
              Try another Hindi or Bhojpuri song, artist, or collection name.
            </p>
          </div>
        )}

        {hasQuery && totalResults > 0 && (
          <div className="mt-10 space-y-10">
            {results.artists.length > 0 && (
              <section>
                <h2 className="font-display text-2xl uppercase tracking-wide text-lime">
                  ARTISTS ({results.artists.length})
                </h2>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {results.artists.map((artist) => (
                    <Link
                      key={artist.id}
                      href={`/artists/${artist.slug}`}
                      className="rounded-full border-2 border-white/20 px-5 py-2.5 font-display text-lg uppercase tracking-wide text-white transition hover:border-lime hover:bg-lime hover:text-ink"
                    >
                      {artist.name}
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {results.collections.length > 0 && (
              <section>
                <h2 className="font-display text-2xl uppercase tracking-wide text-lime">
                  COLLECTIONS ({results.collections.length})
                </h2>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {results.collections.map((col) => (
                    <Link
                      key={col.id}
                      href={`/songs/${col.slug}`}
                      className="rounded-2xl border-2 border-white/15 p-4 transition hover:border-lime"
                    >
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-white/55">
                        {col.language} · {col.songCount} songs
                      </span>
                      <p className="mt-1 font-display text-2xl uppercase text-white">
                        {col.title}
                      </p>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {results.songs.length > 0 && (
              <section>
                <h2 className="font-display text-2xl uppercase tracking-wide text-lime">
                  SONGS ({results.songs.length})
                </h2>
                <ol className="mt-3 flex flex-col">
                  {results.songs.map((song, idx) => (
                    <SongRow
                      key={song.id}
                      song={song}
                      index={idx}
                      queueContext={results.songs}
                    />
                  ))}
                </ol>
              </section>
            )}
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
