"use client";

import React from "react";
import { Heart, ListPlus, Pause, Play } from "lucide-react";
import { usePlayer } from "@/context/PlayerContext";
import { formatDuration } from "@/services/catalog";
import { Song } from "@/types/music";

interface SongRowProps {
  song: Song;
  index: number;
  queueContext?: Song[];
}

export function SongRow({ song, index, queueContext }: SongRowProps) {
  const {
    currentSong,
    isPlaying,
    favoriteSongIds,
    playSong,
    togglePlay,
    addToQueue,
    toggleFavorite,
  } = usePlayer();

  const isCurrent = currentSong?.id === song.id;
  const isFav = favoriteSongIds.includes(song.id);

  const handlePlayClick = () => {
    if (isCurrent) {
      togglePlay();
    } else {
      playSong(song, queueContext);
    }
  };

  return (
    <li
      className={`group flex items-center gap-3 border-b border-[var(--border-default)] px-3 py-3.5 transition hover:bg-[var(--bg-subtle)]/60 md:gap-4 ${
        isCurrent ? "bg-[var(--brand-primary)]/15" : ""
      }`}
    >
      {/* Track number */}
      <span className="w-7 shrink-0 font-display text-lg tabular-nums text-[var(--text-muted)] md:w-9">
        {index + 1}
      </span>

      {/* Thumbnail / Language badge */}
      <button
        type="button"
        onClick={handlePlayClick}
        className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-[var(--border-default)] bg-[var(--bg-subtle)]"
        aria-label={`Play ${song.title}`}
      >
        {song.thumbnailUrl ? (
          <img
            src={song.thumbnailUrl}
            alt={song.title}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        ) : (
          <span className="flex h-full w-full items-center justify-center font-display text-sm font-bold text-[var(--text-secondary)]">
            {song.language === "hindi" ? "HI" : "BH"}
          </span>
        )}
        <span
          className={`absolute inset-0 flex items-center justify-center bg-black/55 transition ${
            isCurrent ? "opacity-100" : "opacity-0 group-hover:opacity-100"
          }`}
        >
          {isCurrent && isPlaying ? (
            <Pause className="h-5 w-5 text-[var(--brand-primary)]" />
          ) : (
            <Play className="ml-0.5 h-5 w-5 text-[var(--brand-primary)]" />
          )}
        </span>
      </button>

      {/* Title & Metadata */}
      <div className="min-w-0 flex-1">
        <button
          type="button"
          onClick={handlePlayClick}
          className="block w-full text-left"
        >
          <p
            className={`truncate font-display text-lg font-semibold leading-tight md:text-xl ${
              isCurrent
                ? "text-[var(--text-primary)] underline decoration-[var(--brand-primary)] decoration-2 underline-offset-4"
                : "text-[var(--text-primary)] group-hover:text-black"
            }`}
          >
            {song.title}
            {song.devanagariTitle && (
              <span className="ml-2 font-sans text-sm font-normal text-[var(--text-muted)]">
                {song.devanagariTitle}
              </span>
            )}
          </p>
          <p className="mt-0.5 truncate text-sm text-[var(--text-secondary)]">
            {song.artists.join(", ")}
            {song.releaseYear ? ` · ${song.releaseYear}` : ""}
            {" · "}
            <span className="uppercase">{song.language}</span>
          </p>
        </button>
      </div>

      {/* Best-part cue / duration */}
      <div className="hidden shrink-0 text-right text-xs text-[var(--text-muted)] sm:block">
        <p>{song.startAt > 0 ? `from the best part (${song.startAt}s)` : "plays in full"}</p>
        <p className="mt-0.5 font-mono tabular-nums text-[var(--text-muted)]">
          {formatDuration(song.duration)}
        </p>
      </div>

      {/* Actions */}
      <div className="flex shrink-0 items-center gap-1.5">
        <button
          type="button"
          onClick={() => toggleFavorite(song.id)}
          className={`rounded-xl border p-2 transition ${
            isFav
              ? "border-[var(--brand-primary)] bg-[var(--brand-primary)]/20 text-[var(--text-primary)]"
              : "border-[var(--border-default)] bg-white text-[var(--text-muted)] hover:border-[var(--text-primary)] hover:text-[var(--text-primary)]"
          }`}
          aria-label={isFav ? "Remove from favorites" : "Add to favorites"}
          title={isFav ? "Favorited" : "Favorite"}
        >
          <Heart className={`h-4 w-4 ${isFav ? "fill-current" : ""}`} />
        </button>

        <button
          type="button"
          onClick={() => addToQueue(song)}
          className="rounded-xl border border-[var(--border-default)] bg-white p-2 text-[var(--text-muted)] transition hover:border-[var(--text-primary)] hover:text-[var(--text-primary)]"
          aria-label="Add to queue"
          title="Add to queue"
        >
          <ListPlus className="h-4 w-4" />
        </button>
      </div>
    </li>
  );
}
