import { ARTISTS } from "@/data/artists";
import { COLLECTIONS } from "@/data/collections";
import { LENGTH_OPTIONS, MOOD_OPTIONS } from "@/data/moods";
import { SONGS } from "@/data/songs";
import {
  Artist,
  Collection,
  EnergyLevel,
  Language,
  LanguageFilter,
  MoodId,
  PlaylistLength,
  Song,
} from "@/types/music";

export function getAllSongs(): Song[] {
  return SONGS;
}

export function getSongById(id: string): Song | undefined {
  return SONGS.find((s) => s.id === id);
}

export function getSongsByIds(ids: string[]): Song[] {
  const map = new Map(SONGS.map((s) => [s.id, s]));
  return ids.map((id) => map.get(id)).filter((s): s is Song => Boolean(s));
}

export function getCollectionBySlug(slug: string): Collection | undefined {
  return COLLECTIONS.find((c) => c.slug === slug);
}

export function getSongsForCollection(collectionId: string): Song[] {
  return SONGS.filter((s) => s.collectionIds.includes(collectionId)).sort(
    (a, b) => b.popularity - a.popularity
  );
}

export function getCollectionWithCount(collection: Collection) {
  const songs = getSongsForCollection(collection.id);
  return {
    ...collection,
    songCount: songs.length,
  };
}

export function getAllCollectionsWithCounts(language?: Language) {
  return COLLECTIONS.filter((c) => !language || c.language === language).map(
    getCollectionWithCount
  );
}

export function getArtistBySlug(slug: string): Artist | undefined {
  return ARTISTS.find((a) => a.slug === slug);
}

export function getSongsForArtist(artistName: string): Song[] {
  const lower = artistName.toLowerCase();
  return SONGS.filter((s) =>
    s.artists.some((a) => a.toLowerCase() === lower)
  ).sort((a, b) => b.popularity - a.popularity);
}

export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function formatTotalDuration(songs: Song[]): string {
  const totalSeconds = songs.reduce((acc, s) => acc + s.duration, 0);
  const mins = Math.round(totalSeconds / 60);
  if (mins >= 60) {
    const hrs = Math.floor(mins / 60);
    const rem = mins % 60;
    return `${hrs} hr ${rem} min`;
  }
  return `${mins} min`;
}

export interface GenerateSetInput {
  moods: MoodId[];
  language: LanguageFilter;
  energy: EnergyLevel;
  length: PlaylistLength;
}

export interface GeneratedSet {
  name: string;
  moodLabel: string;
  languageLabel: string;
  energy: EnergyLevel;
  songs: Song[];
  totalDuration: string;
}

export function generateSet(input: GenerateSetInput): GeneratedSet {
  const { moods, language, energy, length } = input;

  // Filter by selected language(s)
  let pool = SONGS.filter((song) => {
    if (language === "all" || language === "both") return true;
    return song.language === language;
  });

  // Score each song by mood match, energy match, and popularity
  const scored = pool.map((song) => {
    let score = song.popularity;
    if (moods.length > 0) {
      const moodMatches = moods.filter((m) => song.moods.includes(m)).length;
      score += moodMatches * 45;
    }
    if (song.energy === energy) {
      score += 30;
    } else if (
      (energy === "full-power" && song.energy === "high") ||
      (energy === "high" && song.energy === "full-power") ||
      (energy === "balanced" && (song.energy === "high" || song.energy === "chill"))
    ) {
      score += 12;
    }
    if (song.isOfficialVerified) {
      score += 8;
    }
    return { song, score };
  });

  scored.sort((a, b) => b.score - a.score);

  const lengthConfig = LENGTH_OPTIONS.find((l) => l.id === length) ?? LENGTH_OPTIONS[0];
  let selected: Song[] = [];

  if (length === "60m") {
    let accSeconds = 0;
    for (const item of scored) {
      selected.push(item.song);
      accSeconds += item.song.duration;
      if (accSeconds >= 3600) break;
    }
  } else {
    selected = scored.slice(0, lengthConfig.targetCount).map((item) => item.song);
  }

  const moodNames =
    moods.length > 0
      ? moods
          .slice(0, 2)
          .map((id) => MOOD_OPTIONS.find((m) => m.id === id)?.label ?? id)
          .join(" + ")
      : "All-Night Mix";

  const languageLabel =
    language === "hindi"
      ? "Hindi"
      : language === "bhojpuri"
      ? "Bhojpuri"
      : "Hindi + Bhojpuri";

  return {
    name: `${moodNames} · ${languageLabel}`,
    moodLabel: moodNames,
    languageLabel,
    energy,
    songs: selected,
    totalDuration: formatTotalDuration(selected),
  };
}

export function searchCatalog(query: string, language: LanguageFilter = "all") {
  const q = query.trim().toLowerCase();
  if (!q) {
    return { songs: [], collections: [], artists: [] };
  }

  const matchesLang = (lang: Language) => {
    if (language === "all" || language === "both") return true;
    return lang === language;
  };

  const songs = SONGS.filter(
    (s) =>
      matchesLang(s.language) &&
      (s.title.toLowerCase().includes(q) ||
        (s.devanagariTitle && s.devanagariTitle.includes(query.trim())) ||
        s.artists.some((a) => a.toLowerCase().includes(q)) ||
        s.tags.some((t) => t.toLowerCase().includes(q)))
  ).sort((a, b) => b.popularity - a.popularity);

  const collections = COLLECTIONS.filter(
    (c) =>
      matchesLang(c.language) &&
      (c.title.toLowerCase().includes(q) || c.description.toLowerCase().includes(q))
  ).map(getCollectionWithCount);

  const artists = ARTISTS.filter(
    (a) => matchesLang(a.language) && a.name.toLowerCase().includes(q)
  );

  return { songs, collections, artists };
}
