"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Edit2, Play, Share2, Shuffle, Trash2 } from "lucide-react";
import { usePlayer } from "@/context/PlayerContext";
import { formatTotalDuration, getSongsByIds } from "@/services/catalog";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SongRow } from "@/components/music/SongRow";

export function PlaylistDetailClient() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[var(--bg-page)] p-10 text-[var(--text-primary)]">Loading playlist...</div>}>
      <PlaylistDetailInner />
    </Suspense>
  );
}

function PlaylistDetailInner() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const {
    customPlaylists,
    playQueue,
    renamePlaylist,
    deletePlaylist,
    removeSongFromPlaylist,
  } = usePlayer();

  const playlist = customPlaylists.find((p) => p.id === params.id);
  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState("");
  const [shareText, setShareText] = useState("Share");

  if (!playlist) {
    return (
      <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)]">
        <SiteHeader />
        <main className="mx-auto max-w-4xl px-6 py-16 text-center md:px-10">
          <h1 className="font-display text-4xl uppercase">Playlist Not Found</h1>
          <p className="mt-3 text-[var(--text-secondary)]">
            This playlist may have been deleted or only exists on another device.
          </p>
          <Link
            href="/#build-your-set"
            className="mt-6 inline-flex rounded-full bg-[var(--brand-primary)] px-6 py-3 font-display text-xl uppercase text-[var(--brand-primary-foreground)]"
          >
            Build a New Set →
          </Link>
        </main>
        <SiteFooter />
      </div>
    );
  }

  const songs = getSongsByIds(playlist.songIds);

  const handleRenameSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (nameInput.trim()) {
      renamePlaylist(playlist.id, nameInput.trim());
    }
    setEditingName(false);
  };

  const handleDelete = () => {
    deletePlaylist(playlist.id);
    router.push("/");
  };

  const handleShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: playlist.name, url });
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
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)]">
      <SiteHeader />

      <main className="mx-auto max-w-4xl px-6 py-10 md:px-10">
        <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-wider text-[var(--text-secondary)]">
          <span>Custom Playlist</span>
          <span>·</span>
          <span>{songs.length} songs</span>
          <span>·</span>
          <span>{formatTotalDuration(songs)}</span>
        </div>

        {editingName ? (
          <form onSubmit={handleRenameSubmit} className="mt-4 flex flex-wrap gap-3">
            <input
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              className="rounded-2xl border-2 border-[var(--text-primary)] bg-white px-4 py-2 font-display text-3xl uppercase text-[var(--text-primary)] focus:outline-none"
              autoFocus
            />
            <button
              type="submit"
              className="rounded-full bg-[var(--brand-primary)] px-5 py-2 font-display text-xl uppercase text-[var(--brand-primary-foreground)]"
            >
              Save
            </button>
          </form>
        ) : (
          <div className="mt-3 flex items-center gap-3">
            <h1 className="font-display text-[44px] uppercase leading-[0.9] md:text-6xl">
              {playlist.name}
            </h1>
            <button
              type="button"
              onClick={() => {
                setNameInput(playlist.name);
                setEditingName(true);
              }}
              className="rounded-full border border-[var(--border-default)] bg-white p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              aria-label="Rename playlist"
            >
              <Edit2 className="h-4 w-4" />
            </button>
          </div>
        )}

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => playQueue(songs, 0, false)}
            disabled={songs.length === 0}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-primary)] px-6 py-3.5 font-display text-2xl uppercase text-[var(--brand-primary-foreground)] disabled:opacity-40"
          >
            <Play className="h-5 w-5 fill-current" />
            Play All
          </button>

          <button
            type="button"
            onClick={() => playQueue(songs, 0, true)}
            disabled={songs.length === 0}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-default)] bg-white px-5 py-3.5 font-display text-xl uppercase text-[var(--text-primary)] disabled:opacity-40"
          >
            <Shuffle className="h-4 w-4" />
            Shuffle
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-default)] bg-white px-5 py-3.5 text-sm font-semibold text-[var(--text-primary)]"
          >
            <Share2 className="h-4 w-4" />
            {shareText}
          </button>

          <button
            type="button"
            onClick={handleDelete}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-default)] bg-white px-4 py-3.5 text-sm font-semibold text-red-600"
          >
            <Trash2 className="h-4 w-4" />
            Delete
          </button>
        </div>

        <ol className="mt-8 flex flex-col">
          {songs.map((song, idx) => (
            <div key={song.id} className="relative">
              <SongRow song={song} index={idx} queueContext={songs} />
              <button
                type="button"
                onClick={() => removeSongFromPlaylist(playlist.id, song.id)}
                className="mt-1 text-xs text-[var(--text-muted)] hover:text-red-600"
              >
                Remove from playlist
              </button>
            </div>
          ))}
        </ol>
      </main>

      <SiteFooter />
    </div>
  );
}
