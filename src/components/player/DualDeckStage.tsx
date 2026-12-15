"use client";

import React from "react";
import { Pause, Play, SkipForward, X } from "lucide-react";
import { usePlayer } from "@/context/PlayerContext";
import { formatDuration } from "@/services/catalog";

interface DualDeckStageProps {
  onClose: () => void;
  onPlayFull: () => void;
}

const WAVEFORM_BARS = [
  28, 45, 62, 38, 75, 90, 54, 82, 68, 95, 48, 72, 88, 60, 42, 78, 92, 65, 50,
  85, 70, 40, 60, 88, 74, 52, 66, 90, 44, 58, 76, 36,
];

export function DualDeckStage({ onClose, onPlayFull }: DualDeckStageProps) {
  const {
    queue,
    currentIndex,
    currentSong,
    isPlaying,
    currentTime,
    duration,
    togglePlay,
    nextTrack,
  } = usePlayer();

  if (!currentSong) return null;

  const nextSong =
    queue.length > 1 ? queue[(currentIndex + 1) % queue.length] : null;
  const totalDur = duration || currentSong.duration || 180;
  const hookStart = currentSong.startAt || 0;
  const hookEnd = Math.min(totalDur, hookStart + 55);
  const progressPct = Math.min(100, (currentTime / totalDur) * 100);

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-between bg-[#070707] px-5 py-6 text-white md:px-10">
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <span className="font-display text-2xl font-extrabold tracking-wide text-[#f1ce14]">
          AUDIO
        </span>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={togglePlay}
            className="inline-flex items-center gap-2 rounded-full border-2 border-white/25 px-4 py-1.5 text-xs font-semibold tabular-nums text-white hover:border-[#f1ce14]"
          >
            {isPlaying ? (
              <Pause className="h-3.5 w-3.5 text-[#f1ce14]" />
            ) : (
              <Play className="h-3.5 w-3.5 text-[#f1ce14]" />
            )}
            <span>
              {formatDuration(currentTime)} / {formatDuration(totalDur)}
            </span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white/30 text-white hover:border-[#f1ce14] hover:text-[#f1ce14]"
            aria-label="Minimize player"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Dual-Deck Stage */}
      <div className="my-auto grid gap-8 md:grid-cols-[1.4fr_0.9fr] md:items-center">
        {/* DECK A · LIVE */}
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#f1ce14]">
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#f1ce14]" />
            <span>DECK A · LIVE</span>
          </div>

          <h2 className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.92] text-white sm:text-6xl">
            {currentSong.title}
          </h2>
          <p className="mt-2 text-lg text-white/70">
            {currentSong.artists.join(", ")} ·{" "}
            <span className="uppercase">{currentSong.language}</span>
          </p>

          {/* Waveform Scrubber with IN / OUT Hook Markers */}
          <div className="mt-8">
            <div className="relative flex h-24 items-end gap-1 overflow-hidden rounded-2xl border border-white/15 bg-white/[0.03] px-3 py-3">
              {WAVEFORM_BARS.map((h, i) => {
                const barPct = (i / WAVEFORM_BARS.length) * 100;
                const isPlayed = barPct <= progressPct;
                return (
                  <div
                    key={i}
                    className={`flex-1 rounded-full transition-colors ${
                      isPlayed ? "bg-[#f1ce14]" : "bg-white/20"
                    }`}
                    style={{ height: `${h}%` }}
                  />
                );
              })}
            </div>
            <div className="mt-2 flex items-center justify-between font-mono text-xs text-white/50">
              <span>
                IN {formatDuration(hookStart)} · OUT {formatDuration(hookEnd)}
              </span>
              <span>{formatDuration(totalDur)}</span>
            </div>
          </div>
        </div>

        {/* DECK B · CUEING */}
        <div className="rounded-3xl border-2 border-white/15 bg-white/[0.03] p-5 opacity-75">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/50">
            <span className="h-2 w-2 rounded-full border border-white/50" />
            <span>DECK B · CUEING</span>
          </div>
          {nextSong ? (
            <div className="mt-3">
              <p className="font-display text-2xl font-bold uppercase leading-tight text-white">
                {nextSong.title}
              </p>
              <p className="mt-1 text-sm text-white/60">
                {nextSong.artists.join(", ")}
              </p>
              <p className="mt-3 font-mono text-xs text-[#f1ce14]">
                Hook starts @{nextSong.startAt}s
              </p>
            </div>
          ) : (
            <p className="mt-3 text-sm text-white/45">
              End of queue — add more tracks to keep the party going.
            </p>
          )}
        </div>
      </div>

      {/* Bottom AGENT Ticker + SKIP / PLAY FULL */}
      <div className="space-y-4">
        <div className="border-y border-white/15 py-2.5 text-xs font-mono">
          <span className="font-bold text-[#f1ce14]">AGENT</span>{" "}
          <span className="text-white/70">
            {nextSong
              ? `Lining up "${nextSong.title}" at its ${nextSong.startAt}s hook...`
              : "Playing final track in set."}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={nextTrack}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#f1ce14] py-4 font-display text-2xl font-bold uppercase text-[#0b0b0b] transition hover:opacity-90"
          >
            <SkipForward className="h-5 w-5" />
            SKIP
          </button>
          <button
            type="button"
            onClick={onPlayFull}
            className="inline-flex items-center justify-center rounded-2xl border-2 border-white/25 py-4 font-display text-2xl font-bold uppercase text-white transition hover:border-[#f1ce14] hover:text-[#f1ce14]"
          >
            PLAY FULL
          </button>
        </div>
      </div>
    </div>
  );
}
