"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Compass,
  Heart,
  Home,
  ListMusic,
  Plus,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { MOOD_OPTIONS } from "@/data/moods";
import { usePlayer } from "@/context/PlayerContext";
import { Collection } from "@/types/music";

interface CollectionWithCount extends Collection {
  songCount: number;
}

const CARD_PALETTES = [
  "bg-white",
  "bg-[#fafafa]",
  "bg-white",
  "bg-[#fefce8]",
];

const LANGUAGES = [
  { id: "all", label: "All" },
  { id: "hindi", label: "Hindi" },
  { id: "english", label: "English" },
  { id: "punjabi", label: "Punjabi" },
  { id: "haryanvi", label: "Haryanvi" },
  { id: "bhojpuri", label: "Bhojpuri" },
] as const;

export function MobileHomeClient({
  collections,
}: {
  collections: CollectionWithCount[];
}) {
  const { savedCollectionIds, toggleSavedCollection, setQueueOpen, queue } =
    usePlayer();
  const [selectedLang, setSelectedLang] = useState<string>("all");

  const filtered = useMemo(() => {
    if (selectedLang === "all") return collections;
    return collections.filter((c) => c.language === selectedLang);
  }, [collections, selectedLang]);

  return (
    <div className="mx-auto max-w-6xl px-4 pb-28 pt-4 md:px-10">
      {/* Horizontal Language Filter Chips (design 1.png style) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
        {LANGUAGES.map((lang) => {
          const active = selectedLang === lang.id;
          return (
            <button
              key={lang.id}
              type="button"
              onClick={() => setSelectedLang(lang.id)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border-[1.5px] border-[#18181b] px-4 py-1.5 text-xs font-semibold transition ${
                active
                  ? "bg-[#18181b] text-white"
                  : "bg-white text-[#18181b] hover:bg-[#fde8c8]"
              }`}
            >
              <span>{lang.label}</span>
              {active ? <X className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
            </button>
          );
        })}
      </div>

      {/* Occasion Quick Pills */}
      <div className="mt-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-bold tracking-tight text-[#0a0a0a]">
            Occasions &amp; Vibes
          </h2>
          <Link
            href="/#build-your-set"
            className="text-xs font-semibold text-[#0a0a0a] underline decoration-[#facc15] decoration-2 underline-offset-4"
          >
            Build Set →
          </Link>
        </div>
        <div className="mt-2.5 flex items-center gap-2 overflow-x-auto pb-2">
          {MOOD_OPTIONS.slice(0, 8).map((mood) => (
            <Link
              key={mood.id}
              href="/#build-your-set"
              className="shrink-0 rounded-full border-[1.5px] border-[#18181b] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#18181b] transition hover:bg-[#f4b860]"
            >
              {mood.label}
            </Link>
          ))}
        </div>
      </div>

      {/* 2-Column Colorful Rounded-3xl Card Grid (design 1.png + design 2.png colors) */}
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {filtered.map((col, idx) => {
          const bgClass = CARD_PALETTES[idx % CARD_PALETTES.length];
          const isSaved = savedCollectionIds.includes(col.id);
          return (
            <div
              key={col.id}
              className={`relative flex flex-col justify-between rounded-3xl border-[1.5px] border-[#18181b] p-4 transition hover:-translate-y-0.5 ${bgClass}`}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="rounded-full border border-[#18181b] bg-white px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#18181b]">
                  {col.language}
                </span>
                <button
                  type="button"
                  onClick={() => toggleSavedCollection(col.id)}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#18181b] bg-white text-[#18181b] transition hover:bg-[#f4b860]"
                  aria-label="Save collection"
                >
                  <Heart
                    className={`h-4 w-4 ${isSaved ? "fill-[#18181b]" : ""}`}
                  />
                </button>
              </div>

              <Link href={`/songs/${col.slug}`} className="mt-6 block">
                <h3 className="font-display text-lg font-bold leading-tight text-[#18181b] sm:text-xl">
                  {col.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs text-[#52525b]">
                  {col.description}
                </p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="rounded-full bg-[#18181b] px-2.5 py-0.5 text-[10px] font-bold text-white">
                    {col.songCount} songs
                  </span>
                  <span className="text-xs font-bold text-[#18181b]">→</span>
                </div>
              </Link>
            </div>
          );
        })}
      </div>

      {/* Floating Mobile Bottom Navigation Bar — Always Visible */}
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-around border-t border-[#e4e4e7] bg-white/95 px-3 py-3 text-[#0a0a0a] backdrop-blur-md md:hidden"
      >
        <Link
          href="/"
          className="flex flex-col items-center gap-1 text-[11px] font-bold text-[#0a0a0a]"
        >
          <Home className="h-5 w-5 text-[#eab308]" />
          <span>Home</span>
        </Link>
        <Link
          href="/search"
          className="flex flex-col items-center gap-1 text-[11px] font-medium text-[#71717a] hover:text-[#0a0a0a]"
        >
          <Search className="h-5 w-5" />
          <span>Search</span>
        </Link>
        <Link
          href="/songs"
          className="flex flex-col items-center gap-1 text-[11px] font-medium text-[#71717a] hover:text-[#0a0a0a]"
        >
          <Compass className="h-5 w-5" />
          <span>Explore</span>
        </Link>
        <Link
          href="/#build-your-set"
          className="flex flex-col items-center gap-1 text-[11px] font-medium text-[#71717a] hover:text-[#0a0a0a]"
        >
          <Sparkles className="h-5 w-5" />
          <span>Set</span>
        </Link>
        <button
          type="button"
          onClick={() => setQueueOpen(true)}
          className="flex flex-col items-center gap-1 text-[11px] font-medium text-[#71717a] hover:text-[#0a0a0a]"
        >
          <ListMusic className="h-5 w-5" />
          <span>Queue ({queue.length})</span>
        </button>
      </nav>
    </div>
  );
}
