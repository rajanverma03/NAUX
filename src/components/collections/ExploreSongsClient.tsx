"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { Collection } from "@/types/music";

interface CollectionWithCount extends Collection {
  songCount: number;
}

export function ExploreSongsClient({
  collections,
}: {
  collections: CollectionWithCount[];
}) {
  const searchParams = useSearchParams();
  const initialLang = searchParams.get("lang");
  const [language, setLanguage] = useState<"all" | "hindi" | "bhojpuri">(
    initialLang === "hindi" || initialLang === "bhojpuri" ? initialLang : "all"
  );
  const [sort, setSort] = useState<"popular" | "newest" | "alpha">("popular");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return collections
      .filter((c) => {
        if (language !== "all" && c.language !== language) return false;
        if (q && !c.title.toLowerCase().includes(q) && !c.description.toLowerCase().includes(q)) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sort === "popular") return b.popularity - a.popularity;
        if (sort === "newest") return b.createdAt.localeCompare(a.createdAt);
        return a.title.localeCompare(b.title);
      });
  }, [collections, language, sort, query]);

  return (
    <div className="mt-8">
      {/* Controls: Language filter, Sort, Search */}
      <div className="flex flex-col gap-4 border-b border-[var(--border-default)] pb-6 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {(["all", "hindi", "bhojpuri"] as const).map((lang) => {
            const active = language === lang;
            return (
              <button
                key={lang}
                type="button"
                onClick={() => setLanguage(lang)}
                className={`rounded-full border px-5 py-2 font-display text-base font-semibold uppercase tracking-wide transition ${
                  active
                    ? "border-[var(--brand-primary)] bg-[var(--brand-primary)] text-[var(--brand-primary-foreground)]"
                    : "border-[var(--border-default)] bg-white text-[var(--text-secondary)] hover:border-[var(--text-primary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {lang === "all" ? "All" : lang === "hindi" ? "Hindi" : "Bhojpuri"}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 sm:w-64 sm:flex-initial">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter collections..."
              className="w-full rounded-full border border-[var(--border-default)] bg-white py-2 pl-10 pr-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--text-primary)] focus:outline-none"
            />
          </div>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as "popular" | "newest" | "alpha")}
            className="rounded-full border border-[var(--border-default)] bg-white px-4 py-2 text-sm text-[var(--text-primary)] focus:border-[var(--text-primary)] focus:outline-none"
            aria-label="Sort collections"
          >
            <option value="popular">Popular</option>
            <option value="newest">Newest</option>
            <option value="alpha">Alphabetical</option>
          </select>
        </div>
      </div>

      {/* Collection Cards */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-[var(--border-default)] bg-white p-10 text-center">
          <p className="font-display text-2xl uppercase text-[var(--text-primary)]">No collections found</p>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Try clearing your search or switching language filters.
          </p>
        </div>
      ) : (
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {filtered.map((col) => (
            <li key={col.id}>
              <Link
                href={`/songs/${col.slug}`}
                className="group flex h-full flex-col justify-between rounded-2xl border border-[var(--border-default)] bg-white p-5 transition hover:border-[var(--text-primary)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-[var(--border-default)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                      {col.language}
                    </span>
                    {col.badge && (
                      <span className="rounded-full bg-[var(--brand-primary)] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--brand-primary-foreground)]">
                        {col.badge}
                      </span>
                    )}
                  </div>
                  <h2 className="mt-3 font-display text-2xl font-bold uppercase leading-tight text-[var(--text-primary)]">
                    {col.title}
                  </h2>
                  <p className="mt-1.5 text-sm text-[var(--text-secondary)]">{col.description}</p>
                </div>
                <p className="mt-4 text-sm text-[var(--text-muted)]">
                  {col.songCount} {col.songCount === 1 ? "song" : "songs"}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
