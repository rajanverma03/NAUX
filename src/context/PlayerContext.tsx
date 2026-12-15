"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { CustomPlaylist, LanguageFilter, Song } from "@/types/music";

interface PlayerContextValue {
  queue: Song[];
  currentIndex: number;
  currentSong: Song | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  shuffle: boolean;
  repeat: "off" | "all" | "one";
  favoriteSongIds: string[];
  savedCollectionIds: string[];
  customPlaylists: CustomPlaylist[];
  playerError: string | null;
  isQueueOpen: boolean;
  setQueueOpen: (open: boolean) => void;
  setIsPlaying: (playing: boolean) => void;
  setCurrentTime: (time: number) => void;
  setDuration: (dur: number) => void;
  setPlayerError: (err: string | null) => void;
  playSong: (song: Song, newQueue?: Song[]) => void;
  playQueue: (songs: Song[], startIndex?: number, shouldShuffle?: boolean) => void;
  togglePlay: () => void;
  nextTrack: () => void;
  prevTrack: () => void;
  setVolume: (vol: number) => void;
  toggleShuffle: () => void;
  cycleRepeat: () => void;
  addToQueue: (song: Song) => void;
  playNext: (song: Song) => void;
  removeFromQueue: (index: number) => void;
  reorderQueue: (fromIndex: number, toIndex: number) => void;
  clearQueue: () => void;
  toggleFavorite: (songId: string) => void;
  toggleSavedCollection: (collectionId: string) => void;
  createPlaylist: (
    name: string,
    songIds?: string[],
    mood?: string,
    language?: LanguageFilter
  ) => CustomPlaylist;
  renamePlaylist: (id: string, name: string) => void;
  deletePlaylist: (id: string) => void;
  addSongToPlaylist: (playlistId: string, songId: string) => void;
  removeSongFromPlaylist: (playlistId: string, songId: string) => void;
}

const PlayerContext = createContext<PlayerContextValue | null>(null);

const STORAGE_KEYS = {
  favorites: "desiaux_favorites_v1",
  savedCollections: "desiaux_saved_collections_v1",
  playlists: "desiaux_playlists_v1",
  volume: "desiaux_volume_v1",
};

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const [queue, setQueue] = useState<Song[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(80);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState<"off" | "all" | "one">("off");
  const [favoriteSongIds, setFavoriteSongIds] = useState<string[]>([]);
  const [savedCollectionIds, setSavedCollectionIds] = useState<string[]>([]);
  const [customPlaylists, setCustomPlaylists] = useState<CustomPlaylist[]>([]);
  const [playerError, setPlayerError] = useState<string | null>(null);
  const [isQueueOpen, setQueueOpen] = useState(false);

  // Hydrate persisted state from localStorage
  useEffect(() => {
    try {
      const favs = localStorage.getItem(STORAGE_KEYS.favorites);
      if (favs) setFavoriteSongIds(JSON.parse(favs));
      const savedCols = localStorage.getItem(STORAGE_KEYS.savedCollections);
      if (savedCols) setSavedCollectionIds(JSON.parse(savedCols));
      const pls = localStorage.getItem(STORAGE_KEYS.playlists);
      if (pls) setCustomPlaylists(JSON.parse(pls));
      const vol = localStorage.getItem(STORAGE_KEYS.volume);
      if (vol) setVolumeState(Number(vol));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const currentSong = useMemo(
    () => (currentIndex >= 0 && currentIndex < queue.length ? queue[currentIndex] : null),
    [queue, currentIndex]
  );

  const playSong = useCallback((song: Song, newQueue?: Song[]) => {
    setPlayerError(null);
    if (newQueue && newQueue.length > 0) {
      setQueue(newQueue);
      const idx = newQueue.findIndex((s) => s.id === song.id);
      setCurrentIndex(idx >= 0 ? idx : 0);
    } else {
      setQueue((prev) => {
        const existingIdx = prev.findIndex((s) => s.id === song.id);
        if (existingIdx >= 0) {
          setCurrentIndex(existingIdx);
          return prev;
        }
        const updated = [...prev, song];
        setCurrentIndex(updated.length - 1);
        return updated;
      });
    }
    setCurrentTime(song.startAt || 0);
    setDuration(song.duration || 0);
    setIsPlaying(true);
  }, []);

  const playQueue = useCallback(
    (songs: Song[], startIndex = 0, shouldShuffle = false) => {
      if (songs.length === 0) return;
      setPlayerError(null);
      const list = shouldShuffle ? shuffleArray(songs) : songs;
      setShuffle(shouldShuffle);
      setQueue(list);
      const idx = Math.max(0, Math.min(startIndex, list.length - 1));
      setCurrentIndex(idx);
      setCurrentTime(list[idx].startAt || 0);
      setDuration(list[idx].duration || 0);
      setIsPlaying(true);
    },
    []
  );

  const togglePlay = useCallback(() => {
    if (!currentSong) return;
    setIsPlaying((prev) => !prev);
  }, [currentSong]);

  const nextTrack = useCallback(() => {
    if (queue.length === 0) return;
    setPlayerError(null);
    if (repeat === "one" && currentSong) {
      setCurrentTime(currentSong.startAt || 0);
      setIsPlaying(true);
      return;
    }
    let nextIdx = currentIndex + 1;
    if (shuffle && queue.length > 1) {
      nextIdx = Math.floor(Math.random() * queue.length);
      if (nextIdx === currentIndex) {
        nextIdx = (currentIndex + 1) % queue.length;
      }
    } else if (nextIdx >= queue.length) {
      if (repeat === "all") {
        nextIdx = 0;
      } else {
        setIsPlaying(false);
        return;
      }
    }
    setCurrentIndex(nextIdx);
    setCurrentTime(queue[nextIdx].startAt || 0);
    setDuration(queue[nextIdx].duration || 0);
    setIsPlaying(true);
  }, [queue, currentIndex, repeat, shuffle, currentSong]);

  const prevTrack = useCallback(() => {
    if (queue.length === 0) return;
    setPlayerError(null);
    const prevIdx = currentIndex - 1 < 0 ? queue.length - 1 : currentIndex - 1;
    setCurrentIndex(prevIdx);
    setCurrentTime(queue[prevIdx].startAt || 0);
    setDuration(queue[prevIdx].duration || 0);
    setIsPlaying(true);
  }, [queue, currentIndex]);

  const setVolume = useCallback((vol: number) => {
    const clamped = Math.max(0, Math.min(100, vol));
    setVolumeState(clamped);
    try {
      localStorage.setItem(STORAGE_KEYS.volume, String(clamped));
    } catch {
      // Ignore
    }
  }, []);

  const toggleShuffle = useCallback(() => {
    setShuffle((prev) => !prev);
  }, []);

  const cycleRepeat = useCallback(() => {
    setRepeat((prev) => (prev === "off" ? "all" : prev === "all" ? "one" : "off"));
  }, []);

  const addToQueue = useCallback((song: Song) => {
    setQueue((prev) => [...prev, song]);
  }, []);

  const playNext = useCallback(
    (song: Song) => {
      setQueue((prev) => {
        if (prev.length === 0) {
          setCurrentIndex(0);
          setIsPlaying(true);
          return [song];
        }
        const copy = [...prev];
        copy.splice(currentIndex + 1, 0, song);
        return copy;
      });
    },
    [currentIndex]
  );

  const removeFromQueue = useCallback(
    (index: number) => {
      setQueue((prev) => {
        const copy = prev.filter((_, i) => i !== index);
        if (copy.length === 0) {
          setCurrentIndex(-1);
          setIsPlaying(false);
        } else if (index < currentIndex) {
          setCurrentIndex((c) => Math.max(0, c - 1));
        } else if (index === currentIndex) {
          setCurrentIndex((c) => Math.min(c, copy.length - 1));
        }
        return copy;
      });
    },
    [currentIndex]
  );

  const reorderQueue = useCallback(
    (fromIndex: number, toIndex: number) => {
      setQueue((prev) => {
        if (
          fromIndex < 0 ||
          toIndex < 0 ||
          fromIndex >= prev.length ||
          toIndex >= prev.length
        ) {
          return prev;
        }
        const copy = [...prev];
        const [moved] = copy.splice(fromIndex, 1);
        copy.splice(toIndex, 0, moved);
        if (fromIndex === currentIndex) {
          setCurrentIndex(toIndex);
        }
        return copy;
      });
    },
    [currentIndex]
  );

  const clearQueue = useCallback(() => {
    setQueue([]);
    setCurrentIndex(-1);
    setIsPlaying(false);
  }, []);

  const toggleFavorite = useCallback((songId: string) => {
    setFavoriteSongIds((prev) => {
      const next = prev.includes(songId)
        ? prev.filter((id) => id !== songId)
        : [...prev, songId];
      try {
        localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  }, []);

  const toggleSavedCollection = useCallback((collectionId: string) => {
    setSavedCollectionIds((prev) => {
      const next = prev.includes(collectionId)
        ? prev.filter((id) => id !== collectionId)
        : [...prev, collectionId];
      try {
        localStorage.setItem(STORAGE_KEYS.savedCollections, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  }, []);

  const createPlaylist = useCallback(
    (
      name: string,
      songIds: string[] = [],
      mood?: string,
      language?: LanguageFilter
    ): CustomPlaylist => {
      const now = new Date().toISOString();
      const playlist: CustomPlaylist = {
        id: `pl-${Date.now().toString(36)}`,
        name: name.trim() || "Untitled Set",
        mood,
        language,
        songIds,
        createdAt: now,
        updatedAt: now,
      };
      setCustomPlaylists((prev) => {
        const next = [playlist, ...prev];
        try {
          localStorage.setItem(STORAGE_KEYS.playlists, JSON.stringify(next));
        } catch {
          // Ignore
        }
        return next;
      });
      return playlist;
    },
    []
  );

  const renamePlaylist = useCallback((id: string, name: string) => {
    setCustomPlaylists((prev) => {
      const next = prev.map((p) =>
        p.id === id ? { ...p, name: name.trim() || p.name, updatedAt: new Date().toISOString() } : p
      );
      try {
        localStorage.setItem(STORAGE_KEYS.playlists, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  }, []);

  const deletePlaylist = useCallback((id: string) => {
    setCustomPlaylists((prev) => {
      const next = prev.filter((p) => p.id !== id);
      try {
        localStorage.setItem(STORAGE_KEYS.playlists, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  }, []);

  const addSongToPlaylist = useCallback((playlistId: string, songId: string) => {
    setCustomPlaylists((prev) => {
      const next = prev.map((p) => {
        if (p.id !== playlistId || p.songIds.includes(songId)) return p;
        return {
          ...p,
          songIds: [...p.songIds, songId],
          updatedAt: new Date().toISOString(),
        };
      });
      try {
        localStorage.setItem(STORAGE_KEYS.playlists, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  }, []);

  const removeSongFromPlaylist = useCallback((playlistId: string, songId: string) => {
    setCustomPlaylists((prev) => {
      const next = prev.map((p) => {
        if (p.id !== playlistId) return p;
        return {
          ...p,
          songIds: p.songIds.filter((id) => id !== songId),
          updatedAt: new Date().toISOString(),
        };
      });
      try {
        localStorage.setItem(STORAGE_KEYS.playlists, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  }, []);

  const value: PlayerContextValue = {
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
    savedCollectionIds,
    customPlaylists,
    playerError,
    isQueueOpen,
    setQueueOpen,
    setIsPlaying,
    setCurrentTime,
    setDuration,
    setPlayerError,
    playSong,
    playQueue,
    togglePlay,
    nextTrack,
    prevTrack,
    setVolume,
    toggleShuffle,
    cycleRepeat,
    addToQueue,
    playNext,
    removeFromQueue,
    reorderQueue,
    clearQueue,
    toggleFavorite,
    toggleSavedCollection,
    createPlaylist,
    renamePlaylist,
    deletePlaylist,
    addSongToPlaylist,
    removeSongFromPlaylist,
  };

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
}

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) {
    throw new Error("usePlayer must be used within a PlayerProvider");
  }
  return ctx;
}
