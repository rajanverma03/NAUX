"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Bookmark, Check, Play, Share2, Shuffle, Sparkles } from "lucide-react";
import { ENERGY_OPTIONS, LENGTH_OPTIONS, MOOD_OPTIONS } from "@/data/moods";
import { usePlayer } from "@/context/PlayerContext";
import { GeneratedSet, generateSet } from "@/services/catalog";
import { EnergyLevel, LanguageFilter, MoodId, PlaylistLength } from "@/types/music";
import { SongRow } from "@/components/music/SongRow";

export function BuildYourSet() {
  const { playQueue, createPlaylist } = usePlayer();

  const [selectedMoods, setSelectedMoods] = useState<MoodId[]>(["house-party"]);
  const [language, setLanguage] = useState<LanguageFilter>("both");
  const [energy, setEnergy] = useState<EnergyLevel>("high");
  const [length, setLength] = useState<PlaylistLength>("10");

  const [generated, setGenerated] = useState<GeneratedSet | null>(null);
  const [savedPlaylistId, setSavedPlaylistId] = useState<string | null>(null);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);

  const toggleMood = (id: MoodId) => {
    setSelectedMoods((prev) =>
      prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]
    );
  };

  const handleBuildSet = () => {
    const result = generateSet({
      moods: selectedMoods,
      language,
      energy,
      length,
    });
    setGenerated(result);
    setSavedPlaylistId(null);
    setShareFeedback(null);
  };

  const handleSavePlaylist = () => {
    if (!generated) return;
    const created = createPlaylist(
      generated.name,
      generated.songs.map((s) => s.id),
      generated.moodLabel,
      language
    );
    setSavedPlaylistId(created.id);
  };

  const handleShare = async () => {
    if (!generated) return;
    const shareUrl = `${window.location.origin}/#build-your-set`;
    const shareData = {
      title: `DESI AUX — ${generated.name}`,
      text: `Check out this ${generated.languageLabel} set (${generated.songs.length} songs, ${generated.totalDuration}) on DESI AUX!`,
      url: shareUrl,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(`${shareData.text} ${shareUrl}`);
        setShareFeedback("Copied!");
        setTimeout(() => setShareFeedback(null), 2500);
      }
    } catch {
      // User cancelled share
    }
  };

  return (
    <section
      id="build-your-set"
      className="mx-auto max-w-6xl px-6 py-14 md:px-10 md:py-20"
    >
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-display text-xs font-bold uppercase tracking-widest text-[var(--text-muted)]">
            INTERACTIVE SET BUILDER
          </p>
          <h2 className="mt-2 font-display text-4xl font-bold leading-tight text-[var(--text-primary)] md:text-5xl">
            Build Your Set
          </h2>
          <p className="mt-3 max-w-2xl text-base text-[var(--text-secondary)] md:text-lg">
            Tell us the vibe. We&apos;ll build the perfect Hindi and Bhojpuri playlist
            for your moment.
          </p>
        </div>
      </div>

      {/* Step 1: Mood / Occasion */}
      <div className="space-y-10">
        <div>
          <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-[var(--text-primary)]">
            1. Pick the Mood or Occasion
          </h3>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">Select one or multiple vibes.</p>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {MOOD_OPTIONS.map((mood) => {
              const active = selectedMoods.includes(mood.id);
              return (
                <button
                  key={mood.id}
                  type="button"
                  onClick={() => toggleMood(mood.id)}
                  className={`flex flex-col items-start rounded-2xl border p-4 text-left transition ${
                    active
                      ? "border-[var(--brand-primary)] bg-[var(--brand-primary)] text-[var(--brand-primary-foreground)] shadow-sm"
                      : "border-[var(--border-default)] bg-white text-[var(--text-primary)] hover:border-[var(--text-secondary)]"
                  }`}
                >
                  <span className="font-display text-xl uppercase leading-tight">
                    {mood.label}
                  </span>
                  <span
                    className={`mt-1 text-xs ${
                      active ? "text-ink/80" : "text-white/50"
                    }`}
                  >
                    {mood.hint}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Language */}
        <div>
          <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-[var(--text-primary)]">
            2. Music Language
          </h3>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Exclusively Hindi and Bhojpuri.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {(
              [
                { id: "hindi", label: "Hindi", sub: "Bollywood, Retro, Sufi & Hip-Hop" },
                { id: "bhojpuri", label: "Bhojpuri", sub: "Party, DJ, Wedding & Folk" },
                { id: "both", label: "Hindi + Bhojpuri", sub: "The ultimate desi mix" },
              ] as const
            ).map((opt) => {
              const active = language === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLanguage(opt.id)}
                  className={`rounded-2xl border-2 p-5 text-left transition ${
                    active
                      ? "border-[var(--brand-primary)] bg-[var(--brand-primary)] text-[var(--brand-primary-foreground)] shadow-sm"
                      : "border-[var(--border-default)] bg-white text-[var(--text-primary)] hover:border-[var(--text-secondary)]"
                  }`}
                >
                  <span className="block font-display text-2xl font-bold uppercase leading-none">
                    {opt.label}
                  </span>
                  <span
                    className={`mt-2 block text-xs ${
                      active ? "text-[var(--text-primary)]/80" : "text-[var(--text-secondary)]"
                    }`}
                  >
                    {opt.sub}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 3 & 4: Energy & Length */}
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-[var(--text-primary)]">
              3. Energy Level
            </h3>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {ENERGY_OPTIONS.map((opt) => {
                const active = energy === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setEnergy(opt.id)}
                    className={`rounded-2xl border p-4 text-left transition ${
                      active
                        ? "border-[var(--brand-primary)] bg-[var(--brand-primary)] text-[var(--brand-primary-foreground)] shadow-sm"
                        : "border-[var(--border-default)] bg-white text-[var(--text-primary)] hover:border-[var(--text-secondary)]"
                    }`}
                  >
                    <span className="block font-display text-lg font-bold uppercase leading-tight">
                      {opt.label}
                    </span>
                    <span
                      className={`mt-1 block text-xs ${
                        active ? "text-[var(--text-primary)]/80" : "text-[var(--text-secondary)]"
                      }`}
                    >
                      {opt.desc}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-[var(--text-primary)]">
              4. Playlist Length
            </h3>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {LENGTH_OPTIONS.map((opt) => {
                const active = length === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setLength(opt.id)}
                    className={`rounded-2xl border p-4 text-left transition ${
                      active
                        ? "border-[var(--brand-primary)] bg-[var(--brand-primary)] text-[var(--brand-primary-foreground)] shadow-sm"
                        : "border-[var(--border-default)] bg-white text-[var(--text-primary)] hover:border-[var(--text-secondary)]"
                    }`}
                  >
                    <span className="block font-display text-xl font-bold uppercase leading-tight">
                      {opt.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Build My Set CTA */}
        <div className="pt-2">
          <button
            type="button"
            onClick={handleBuildSet}
            className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-[var(--brand-primary)] px-8 py-4 font-display text-2xl font-bold uppercase tracking-wide text-[var(--brand-primary-foreground)] shadow-sm transition hover:bg-[var(--brand-primary-hover)] sm:w-auto md:px-10"
          >
            <Sparkles className="h-6 w-6" />
            BUILD MY SET →
          </button>
        </div>
      </div>

      {/* Generated Playlist View */}
      {generated && (
        <div className="mt-14 rounded-3xl border border-[var(--border-default)] bg-white p-6 shadow-sm md:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-default)] pb-6">
            <div>
              <span className="inline-block rounded-full bg-[var(--brand-primary)]/25 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                {generated.languageLabel} · {generated.songs.length} songs ·{" "}
                {generated.totalDuration}
              </span>
              <h3 className="mt-3 font-display text-3xl font-bold leading-tight text-[var(--text-primary)] md:text-4xl">
                {generated.name}
              </h3>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                Mood: {generated.moodLabel} · Energy: {generated.energy.replace("-", " ")}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => playQueue(generated.songs, 0, false)}
                className="inline-flex items-center gap-2 rounded-2xl bg-lime px-5 py-3 font-display text-xl uppercase tracking-wide text-ink transition hover:opacity-90"
              >
                <Play className="h-4 w-4 fill-current" />
                Play All
              </button>

              <button
                type="button"
                onClick={() => playQueue(generated.songs, 0, true)}
                className="inline-flex items-center gap-2 rounded-2xl border-2 border-white/25 px-4 py-3 font-display text-xl uppercase tracking-wide text-white transition hover:border-lime hover:text-lime"
              >
                <Shuffle className="h-4 w-4" />
                Shuffle
              </button>

              {savedPlaylistId ? (
                <Link
                  href={`/playlists/${savedPlaylistId}`}
                  className="inline-flex items-center gap-2 rounded-2xl border-2 border-lime bg-lime/10 px-4 py-3 text-sm font-semibold text-lime"
                >
                  <Check className="h-4 w-4" />
                  Saved · View Playlist
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={handleSavePlaylist}
                  className="inline-flex items-center gap-2 rounded-2xl border-2 border-white/25 px-4 py-3 text-sm font-semibold text-white transition hover:border-lime hover:text-lime"
                >
                  <Bookmark className="h-4 w-4" />
                  Save Playlist
                </button>
              )}

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-2 rounded-2xl border-2 border-white/25 px-4 py-3 text-sm font-semibold text-white transition hover:border-lime hover:text-lime"
              >
                <Share2 className="h-4 w-4" />
                {shareFeedback ?? "Share"}
              </button>
            </div>
          </div>

          <ol className="mt-4 flex flex-col">
            {generated.songs.map((song, idx) => (
              <SongRow
                key={song.id}
                song={song}
                index={idx}
                queueContext={generated.songs}
              />
            ))}
          </ol>
        </div>
      )}
    </section>
  );
}
