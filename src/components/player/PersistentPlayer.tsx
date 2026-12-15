"use client";

import React, { useEffect, useRef, useState } from "react";
import { DualDeckStage } from "@/components/player/DualDeckStage";
import {
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Heart,
  ListMusic,
  Pause,
  Play,
  Repeat,
  Repeat1,
  Shuffle,
  SkipBack,
  SkipForward,
  Trash2,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { usePlayer } from "@/context/PlayerContext";
import { formatDuration } from "@/services/catalog";
import { getYouTubeSearchUrl, getYouTubeWatchUrl } from "@/services/youtube";

declare global {
  interface Window {
    YT?: {
      Player: new (
        el: HTMLElement | string,
        opts: {
          height?: string | number;
          width?: string | number;
          videoId?: string;
          playerVars?: Record<string, number | string>;
          events?: {
            onReady?: (e: { target: YTPlayerInstance }) => void;
            onStateChange?: (e: { data: number; target: YTPlayerInstance }) => void;
            onError?: () => void;
          };
        }
      ) => YTPlayerInstance;
      PlayerState?: {
        ENDED: number;
        PLAYING: number;
        PAUSED: number;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface YTPlayerInstance {
  loadVideoById: (opts: { videoId: string; startSeconds?: number }) => void;
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  setVolume: (vol: number) => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  destroy: () => void;
}

export function PersistentPlayer() {
  const {
    queue,
    currentIndex,
    currentSong,
    isPlaying,
    currentTime,
    duration,
    volume,
    shuffle,
    repeat,
    favoriteSongIds,
    playerError,
    isQueueOpen,
    setQueueOpen,
    setIsPlaying,
    setCurrentTime,
    setDuration,
    setPlayerError,
    playSong,
    togglePlay,
    nextTrack,
    prevTrack,
    setVolume,
    toggleShuffle,
    cycleRepeat,
    removeFromQueue,
    reorderQueue,
    clearQueue,
    toggleFavorite,
  } = usePlayer();

  const ytContainerRef = useRef<HTMLDivElement | null>(null);
  const ytPlayerRef = useRef<YTPlayerInstance | null>(null);
  const ytReadyRef = useRef(false);
  const lastLoadedVideoRef = useRef<string | null>(null);
  const [isDeckOpen, setIsDeckOpen] = useState(false);

  const handlePlayFull = () => {
    if (ytReadyRef.current && ytPlayerRef.current) {
      try {
        ytPlayerRef.current.seekTo(0, true);
        ytPlayerRef.current.playVideo();
        setCurrentTime(0);
        setIsPlaying(true);
      } catch {
        // ignore
      }
    }
  };

  // Load YouTube IFrame API script once
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.YT?.Player) return;

    const existing = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
    if (!existing) {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      document.head.appendChild(tag);
    }
  }, []);

  // Initialize or update YouTube player when currentSong changes
  useEffect(() => {
    if (!currentSong) return;

    if (!currentSong.youtubeVideoId) {
      lastLoadedVideoRef.current = null;
      if (ytPlayerRef.current) {
        try {
          ytPlayerRef.current.pauseVideo();
        } catch {
          // ignore
        }
      }
      setPlayerError("No embedded YouTube ID for this track — use Open on YouTube.");
      return;
    }

    setPlayerError(null);
    const videoId = currentSong.youtubeVideoId;
    const startAt = currentSong.startAt || 0;

    const initOrLoad = () => {
      if (!ytContainerRef.current || !window.YT?.Player) return;

      if (!ytPlayerRef.current) {
        ytPlayerRef.current = new window.YT.Player(ytContainerRef.current, {
          height: "180",
          width: "320",
          videoId,
          playerVars: {
            autoplay: isPlaying ? 1 : 0,
            start: startAt,
            rel: 0,
            modestbranding: 1,
          },
          events: {
            onReady: (e) => {
              ytReadyRef.current = true;
              e.target.setVolume(volume);
              if (isPlaying) e.target.playVideo();
            },
            onStateChange: (e) => {
              if (e.data === 0) {
                nextTrack();
              } else if (e.data === 1) {
                setIsPlaying(true);
              } else if (e.data === 2) {
                setIsPlaying(false);
              }
            },
            onError: () => {
              setPlayerError("Playback unavailable in embed. Open official video on YouTube.");
              setIsPlaying(false);
            },
          },
        });
        lastLoadedVideoRef.current = videoId;
      } else if (ytReadyRef.current && lastLoadedVideoRef.current !== videoId) {
        ytPlayerRef.current.loadVideoById({ videoId, startSeconds: startAt });
        lastLoadedVideoRef.current = videoId;
      }
    };

    if (window.YT?.Player) {
      initOrLoad();
    } else {
      window.onYouTubeIframeAPIReady = initOrLoad;
    }
  }, [currentSong, isPlaying, nextTrack, setIsPlaying, setPlayerError, volume]);

  // Sync play/pause
  useEffect(() => {
    if (!ytReadyRef.current || !ytPlayerRef.current || !currentSong?.youtubeVideoId) return;
    try {
      if (isPlaying) {
        ytPlayerRef.current.playVideo();
      } else {
        ytPlayerRef.current.pauseVideo();
      }
    } catch {
      // ignore
    }
  }, [isPlaying, currentSong]);

  // Sync volume
  useEffect(() => {
    if (!ytReadyRef.current || !ytPlayerRef.current) return;
    try {
      ytPlayerRef.current.setVolume(volume);
    } catch {
      // ignore
    }
  }, [volume]);

  // Poll playback progress
  useEffect(() => {
    if (!isPlaying || !currentSong?.youtubeVideoId) return;
    const interval = setInterval(() => {
      if (ytReadyRef.current && ytPlayerRef.current) {
        try {
          const t = ytPlayerRef.current.getCurrentTime();
          const d = ytPlayerRef.current.getDuration();
          if (typeof t === "number" && !Number.isNaN(t)) setCurrentTime(t);
          if (typeof d === "number" && d > 0) setDuration(d);
        } catch {
          // ignore
        }
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [isPlaying, currentSong, setCurrentTime, setDuration]);

  if (!currentSong) {
    return null;
  }

  const isFav = favoriteSongIds.includes(currentSong.id);
  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const youtubeHref = currentSong.youtubeVideoId
    ? getYouTubeWatchUrl(currentSong.youtubeVideoId, currentSong.startAt)
    : getYouTubeSearchUrl(currentSong);

  return (
    <>
      {isDeckOpen && (
        <DualDeckStage
          onClose={() => setIsDeckOpen(false)}
          onPlayFull={handlePlayFull}
        />
      )}

      {/* Hidden YouTube IFrame container */}
      <div className="pointer-events-none fixed -bottom-96 -left-96 h-44 w-80 opacity-0" aria-hidden="true">
        <div ref={ytContainerRef} />
      </div>

      {/* Queue Drawer */}
      {isQueueOpen && (
        <div className="fixed inset-x-0 bottom-24 z-40 mx-auto max-w-3xl px-4">
          <div className="rounded-3xl border-2 border-white/20 bg-[#0d0d0d] p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <h3 className="font-display text-2xl uppercase tracking-wide text-white">
                  UP NEXT ({queue.length})
                </h3>
                <p className="text-xs text-white/50">
                  Reorder tracks or jump straight to any song
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={clearQueue}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3 py-1.5 text-xs font-medium text-white/70 transition hover:border-white/50 hover:text-white"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Clear
                </button>
                <button
                  type="button"
                  onClick={() => setQueueOpen(false)}
                  className="rounded-full border border-white/20 p-1.5 text-white/70 transition hover:border-lime hover:text-lime"
                  aria-label="Close queue"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="max-h-72 space-y-2 overflow-y-auto pr-1">
              {queue.map((song, idx) => {
                const active = idx === currentIndex;
                return (
                  <div
                    key={`${song.id}-${idx}`}
                    className={`flex items-center justify-between gap-3 rounded-2xl border px-3 py-2.5 transition ${
                      active
                        ? "border-lime bg-lime/10"
                        : "border-white/10 bg-white/[0.02] hover:border-white/25"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => playSong(song, queue)}
                      className="flex min-w-0 flex-1 items-center gap-3 text-left"
                    >
                      <span className="w-6 shrink-0 font-mono text-xs text-white/40">
                        {idx + 1}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p
                          className={`truncate font-display text-lg uppercase leading-tight ${
                            active ? "text-lime" : "text-white"
                          }`}
                        >
                          {song.title}
                        </p>
                        <p className="truncate text-xs text-white/55">
                          {song.artists.join(", ")} · {song.language.toUpperCase()}
                        </p>
                      </div>
                    </button>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => reorderQueue(idx, idx - 1)}
                        disabled={idx === 0}
                        className="rounded-lg p-1 text-white/45 hover:text-white disabled:opacity-25"
                        aria-label="Move up"
                      >
                        <ChevronUp className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => reorderQueue(idx, idx + 1)}
                        disabled={idx === queue.length - 1}
                        className="rounded-lg p-1 text-white/45 hover:text-white disabled:opacity-25"
                        aria-label="Move down"
                      >
                        <ChevronDown className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeFromQueue(idx)}
                        className="rounded-lg p-1 text-white/45 hover:text-red-400"
                        aria-label="Remove from queue"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Persistent Bottom Player Bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[var(--border-default)] bg-white/95 shadow-lg backdrop-blur-md">
        {/* Progress bar */}
        <div className="h-1 w-full bg-[var(--bg-subtle)]">
          <div
            className="h-full bg-[var(--brand-primary)] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 md:flex-nowrap md:px-8">
          {/* Track info */}
          <div className="flex min-w-0 flex-1 items-center gap-3">
            {currentSong.thumbnailUrl ? (
              <img
                src={currentSong.thumbnailUrl}
                alt={currentSong.title}
                className="h-12 w-12 shrink-0 rounded-xl border border-white/15 object-cover"
              />
            ) : (
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 font-display text-lg text-lime">
                {currentSong.language === "hindi" ? "HI" : "BH"}
              </div>
            )}
            <div className="min-w-0 flex-1">
              <button
                type="button"
                onClick={() => setIsDeckOpen(true)}
                className="flex w-full items-center gap-2 text-left"
              >
                <p className="truncate font-display text-lg font-bold leading-none text-[var(--text-primary)] underline decoration-[#f1ce14] decoration-2 underline-offset-4">
                  {currentSong.title}
                </p>
                {currentSong.startAt > 0 && (
                  <span className="hidden shrink-0 rounded-full bg-[var(--brand-primary)]/25 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--text-primary)] sm:inline-block">
                    Hook @{currentSong.startAt}s
                  </span>
                )}
              </button>
              <p className="mt-1 truncate text-xs text-[var(--text-secondary)]">
                {currentSong.artists.join(", ")} ·{" "}
                <span className="uppercase">{currentSong.language}</span>
              </p>
              {playerError && (
                <p className="mt-0.5 truncate text-[11px] text-amber-700">{playerError}</p>
              )}
            </div>
          </div>

          {/* Playback controls */}
          <div className="flex items-center gap-2 md:gap-3">
            <button
              type="button"
              onClick={toggleShuffle}
              className={`rounded-full p-2 transition ${
                shuffle ? "text-[#eab308]" : "text-[#52525b] hover:text-[#0a0a0a]"
              }`}
              aria-label="Toggle shuffle"
            >
              <Shuffle className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={prevTrack}
              className="rounded-full p-2 text-[#0a0a0a] transition hover:bg-[#f4f4f5]"
              aria-label="Previous track"
            >
              <SkipBack className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={togglePlay}
              disabled={!currentSong.youtubeVideoId}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--brand-primary)] text-[#0a0a0a] shadow-sm transition hover:scale-105 disabled:bg-[#e4e4e7] disabled:text-[#a1a1aa]"
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="ml-0.5 h-5 w-5" />}
            </button>
            <button
              type="button"
              onClick={nextTrack}
              className="rounded-full p-2 text-[#0a0a0a] transition hover:bg-[#f4f4f5]"
              aria-label="Next track"
            >
              <SkipForward className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={cycleRepeat}
              className={`rounded-full p-2 transition ${
                repeat !== "off" ? "text-[#eab308]" : "text-[#52525b] hover:text-[#0a0a0a]"
              }`}
              aria-label="Cycle repeat"
            >
              {repeat === "one" ? (
                <Repeat1 className="h-4 w-4" />
              ) : (
                <Repeat className="h-4 w-4" />
              )}
            </button>
          </div>

          {/* Right utilities: time, favorite, volume, queue, YouTube */}
          <div className="hidden items-center gap-3 lg:flex">
            <span className="font-mono text-xs tabular-nums text-white/50">
              {formatDuration(currentTime)} / {formatDuration(duration || currentSong.duration)}
            </span>

            <button
              type="button"
              onClick={() => toggleFavorite(currentSong.id)}
              className={`rounded-full p-2 transition ${
                isFav ? "text-lime" : "text-white/50 hover:text-white"
              }`}
              aria-label="Favorite track"
            >
              <Heart className={`h-4 w-4 ${isFav ? "fill-current" : ""}`} />
            </button>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setVolume(volume === 0 ? 80 : 0)}
                className="text-white/60 hover:text-white"
                aria-label="Mute or unmute"
              >
                {volume === 0 ? (
                  <VolumeX className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
              </button>
              <input
                type="range"
                min={0}
                max={100}
                value={volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                className="h-1 w-20 cursor-pointer accent-[#c8ff00]"
                aria-label="Volume"
              />
            </div>

            <button
              type="button"
              onClick={() => setQueueOpen(!isQueueOpen)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                isQueueOpen
                  ? "border-lime bg-lime text-ink"
                  : "border-white/20 text-white/75 hover:border-white/50"
              }`}
            >
              <ListMusic className="h-3.5 w-3.5" />
              Queue ({queue.length})
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
