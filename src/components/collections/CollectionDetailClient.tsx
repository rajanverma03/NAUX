"use client";

import React, { useMemo, useState } from "react";
import { Bookmark, Play, Search, Share2, Shuffle } from "lucide-react";
import { usePlayer } from "@/context/PlayerContext";
import { Collection, Song } from "@/types/music";
import { SongRow } from "@/components/music/SongRow";

export function CollectionDetailClient({
  collection,
  songs,
}: {
  collection: Collection;
  songs: Song[];
}) {
  const { playQueue, savedCollectionIds, toggleSavedCollection } = usePlayer();
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<"popular" | "newest" | "alpha">("popular");
  const [visibleCount, setVisibleCount] = useState(20);
  const [shareText, setShareText] = useState("Share");

  const isSaved = savedCollectionIds.includes(collection.id);

  const filteredSongs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return songs
      .filter((s) => {
        if (!q) return true;
        return (
          s.title.toLowerCase().includes(q) ||
          s.artists.some((a) => a.toLowerCase().includes(q))
        );
      })
      .sort((a, b) => {
        if (sort === "popular") return b.popularity - a.popularity;
        if (sort === "newest") return (b.releaseYear ?? 0) - (a.releaseYear ?? 0);
        return a.title.localeCompare(b.title);
      });
  }, [songs, query, sort]);

  const visibleSongs = filteredSongs.slice(0, visibleCount);

  const handleShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({
          title: `${collection.title} — DESI AUX`,
          text: collection.description,
          url,
        });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(url);
        setShareText("Copied!");
        setTimeout(() => setShareText("Share"), 2000);
      }
    } catch {
      // ignore
    }
  };

  return (
    <div>
      {/* Action Buttons */}
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => playQueue(filteredSongs, 0, false)}
          disabled={filteredSongs.length === 0}
          className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-primary)] px-7 py-4 font-display text-xl font-bold uppercase tracking-wide text-[var(--brand-primary-foreground)] shadow-sm transition hover:bg-[var(--brand-primary-hover)] disabled:opacity-40"
        >
          <Play className="h-5 w-5 fill-current" />
          PLAY THIS AS A SET →
        </button>

        <button
          type="button"
          onClick={() => playQueue(filteredSongs, 0, true)}
          disabled={filteredSongs.length === 0}
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border-default)] bg-white px-5 py-4 font-display text-lg font-semibold uppercase tracking-wide text-[var(--text-primary)] transition hover:border-[var(--text-primary)] disabled:opacity-40"
        >
          <Shuffle className="h-4 w-4" />
          Shuffle
        </button>

        <button
          type="button"
          onClick={() => toggleSavedCollection(collection.id)}
          className={`inline-flex items-center gap-2 rounded-full border px-5 py-4 text-sm font-semibold transition ${
            isSaved
              ? "border-[var(--brand-primary)] bg-[var(--brand-primary)]/25 text-[var(--text-primary)]"
              : "border-[var(--border-default)] bg-white text-[var(--text-primary)] hover:border-[var(--text-primary)]"
          }`}
        >
          <Bookmark className={`h-4 w-4 ${isSaved ? "fill-current" : ""}`} />
          {isSaved ? "Saved" : "Save"}
        </button>

        <button
          type="button"
          onClick={handleShare}
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border-default)] bg-white px-5 py-4 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--text-primary)]"
        >
          <Share2 className="h-4 w-4" />
          {shareText}
        </button>
      </div>

      {/* Search & Sort inside collection */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-default)] pb-4">
        <div className="relative flex-1 sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search in this collection..."
            className="w-full rounded-full border border-[var(--border-default)] bg-white py-2 pl-10 pr-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--text-primary)] focus:outline-none"
          />
        </div>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as "popular" | "newest" | "alpha")}
          className="rounded-full border border-[var(--border-default)] bg-white px-4 py-2 text-sm text-[var(--text-primary)] focus:border-[var(--text-primary)] focus:outline-none"
          aria-label="Sort songs"
        >
          <option value="popular">Popular</option>
          <option value="newest">Newest</option>
          <option value="alpha">Alphabetical</option>
        </select>
      </div>

      {/* Song List */}
      {visibleSongs.length === 0 ? (
        <div className="mt-8 rounded-2xl border-2 border-white/15 p-8 text-center">
          <p className="font-display text-2xl uppercase text-white">No matching songs</p>
          <p className="mt-1 text-sm text-white/55">Try a different search term.</p>
        </div>
      ) : (
        <ol className="mt-4 flex flex-col">
          {visibleSongs.map((song, idx) => (
            <SongRow
              key={song.id}
              song={song}
              index={idx}
              queueContext={filteredSongs}
            />
          ))}
        </ol>
      )}

      {visibleCount < filteredSongs.length && (
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + 20)}
            className="rounded-2xl border-2 border-white/25 px-6 py-3 font-display text-xl uppercase tracking-wide text-white transition hover:border-lime hover:text-lime"
          >
            Load More ({filteredSongs.length - visibleCount} remaining)
          </button>
        </div>
      )}
    </div>
  );
}
