"use client";

import React, { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { COLLECTIONS } from "@/data/collections";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Language, Song } from "@/types/music";

const ADMIN_SONGS_KEY = "audio_admin_songs_v1";

export default function AdminUploadPage() {
  const [title, setTitle] = useState("");
  const [artists, setArtists] = useState("");
  const [language, setLanguage] = useState<Language>("hindi");
  const [collectionId, setCollectionId] = useState(COLLECTIONS[0].id);
  const [youtubeVideoId, setYoutubeVideoId] = useState("");
  const [startAt, setStartAt] = useState(30);
  const [customSongs, setCustomSongs] = useState<Song[]>([]);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(ADMIN_SONGS_KEY);
      if (raw) setCustomSongs(JSON.parse(raw));
    } catch {
      // ignore
    }
  }, []);

  const handleAddSong = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !artists.trim()) return;

    const newSong: Song = {
      id: `custom-${Date.now().toString(36)}`,
      title: title.trim(),
      slug: title.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      artists: artists.split(",").map((a) => a.trim()).filter(Boolean),
      language,
      collectionIds: [collectionId],
      youtubeVideoId: youtubeVideoId.trim() || undefined,
      thumbnailUrl: youtubeVideoId.trim()
        ? `https://i.ytimg.com/vi/${youtubeVideoId.trim()}/hqdefault.jpg`
        : undefined,
      startAt: Number(startAt) || 0,
      duration: 210,
      energy: "high",
      moods: ["house-party", "shadi"],
      tags: [language],
      popularity: 95,
      isOfficialVerified: Boolean(youtubeVideoId.trim()),
      createdAt: new Date().toISOString().slice(0, 10),
      updatedAt: new Date().toISOString().slice(0, 10),
    };

    const updated = [newSong, ...customSongs];
    setCustomSongs(updated);
    localStorage.setItem(ADMIN_SONGS_KEY, JSON.stringify(updated));
    setTitle("");
    setArtists("");
    setYoutubeVideoId("");
    setSavedMsg(`Added "${newSong.title}"!`);
    setTimeout(() => setSavedMsg(null), 2500);
  };

  const handleDelete = (id: string) => {
    const updated = customSongs.filter((s) => s.id !== id);
    setCustomSongs(updated);
    localStorage.setItem(ADMIN_SONGS_KEY, JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-white text-[#0a0a0a]">
      <SiteHeader />

      <main className="mx-auto max-w-2xl px-6 py-10">
        <span className="inline-block rounded-full bg-[#facc15] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0a0a0a]">
          Admin Studio
        </span>
        <h1 className="mt-3 font-display text-4xl font-bold uppercase">
          Upload Songs
        </h1>
        <p className="mt-2 text-sm text-[#52525b]">
          Add new Hindi, English, Punjabi, Haryanvi, or Bhojpuri tracks with a
          YouTube Video ID and best-part start timestamp.
        </p>

        <form onSubmit={handleAddSong} className="mt-8 space-y-4 rounded-3xl border border-[#e4e4e7] bg-[#fafafa] p-6">
          <div>
            <label className="block text-xs font-bold uppercase text-[#52525b]">
              Song Title *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Kala Chashma"
              className="mt-1 w-full rounded-xl border border-[#e4e4e7] bg-white px-4 py-2.5 text-sm focus:border-[#0a0a0a] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-[#52525b]">
              Artists (comma separated) *
            </label>
            <input
              type="text"
              required
              value={artists}
              onChange={(e) => setArtists(e.target.value)}
              placeholder="e.g. Badshah, Neha Kakkar"
              className="mt-1 w-full rounded-xl border border-[#e4e4e7] bg-white px-4 py-2.5 text-sm focus:border-[#0a0a0a] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold uppercase text-[#52525b]">
                Language
              </label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as Language)}
                className="mt-1 w-full rounded-xl border border-[#e4e4e7] bg-white px-3 py-2.5 text-sm"
              >
                <option value="hindi">Hindi</option>
                <option value="english">English</option>
                <option value="punjabi">Punjabi</option>
                <option value="haryanvi">Haryanvi</option>
                <option value="bhojpuri">Bhojpuri</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-[#52525b]">
                Collection
              </label>
              <select
                value={collectionId}
                onChange={(e) => setCollectionId(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#e4e4e7] bg-white px-3 py-2.5 text-sm"
              >
                {COLLECTIONS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold uppercase text-[#52525b]">
                YouTube Video ID
              </label>
              <input
                type="text"
                value={youtubeVideoId}
                onChange={(e) => setYoutubeVideoId(e.target.value)}
                placeholder="e.g. k4yXQkG2s1E"
                className="mt-1 w-full rounded-xl border border-[#e4e4e7] bg-white px-4 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-[#52525b]">
                Best-Part Start (sec)
              </label>
              <input
                type="number"
                min={0}
                value={startAt}
                onChange={(e) => setStartAt(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border border-[#e4e4e7] bg-white px-4 py-2.5 text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#facc15] py-3.5 font-display text-lg font-bold uppercase text-[#0a0a0a] transition hover:bg-[#eab308]"
          >
            <Plus className="h-5 w-5" />
            Add Song to Catalog
          </button>

          {savedMsg && (
            <p className="text-center text-sm font-semibold text-emerald-700">
              {savedMsg}
            </p>
          )}
        </form>

        {customSongs.length > 0 && (
          <div className="mt-10">
            <h2 className="font-display text-2xl font-bold uppercase">
              Uploaded Songs ({customSongs.length})
            </h2>
            <ul className="mt-4 space-y-2">
              {customSongs.map((s) => (
                <li
                  key={s.id}
                  className="flex items-center justify-between rounded-2xl border border-[#e4e4e7] bg-white px-4 py-3"
                >
                  <div>
                    <p className="font-display font-bold">{s.title}</p>
                    <p className="text-xs text-[#52525b]">
                      {s.artists.join(", ")} · {s.language.toUpperCase()} · Hook @{s.startAt}s
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDelete(s.id)}
                    className="rounded-full p-2 text-[#71717a] hover:text-red-600"
                    aria-label="Delete song"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </main>
    </div>
  );
}
