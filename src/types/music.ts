export type Language = "hindi" | "english" | "punjabi" | "haryanvi" | "bhojpuri";

export type LanguageFilter = "all" | Language | "both";

export type EnergyLevel = "chill" | "balanced" | "high" | "full-power";

export type PlaylistLength = "10" | "20" | "30" | "60m";

export type MoodId =
  | "shadi"
  | "wedding"
  | "mehndi"
  | "baraat"
  | "haldi"
  | "bachelor-party"
  | "house-party"
  | "sangeet"
  | "road-trip"
  | "gym-workout"
  | "chill-evening"
  | "romantic-night"
  | "holi-celebration"
  | "chhath-celebration"
  | "family-function"
  | "festival"
  | "dance-night";

export interface Song {
  id: string;
  title: string;
  devanagariTitle?: string;
  slug: string;
  artists: string[];
  language: Language;
  collectionIds: string[];
  releaseYear?: number;
  thumbnailUrl?: string;
  youtubeVideoId?: string;
  startAt: number; // Best-part start timestamp in seconds
  duration: number; // Duration in seconds
  energy: EnergyLevel;
  moods: MoodId[];
  tags: string[];
  popularity: number; // 1-100
  isOfficialVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Collection {
  id: string;
  slug: string;
  title: string;
  description: string;
  language: Language;
  accentColor?: string;
  badge?: string;
  popularity: number;
  createdAt: string;
}

export interface Artist {
  id: string;
  slug: string;
  name: string;
  language: Language;
  bio: string;
  popularity: number;
}

export interface CustomPlaylist {
  id: string;
  name: string;
  description?: string;
  mood?: string;
  language?: LanguageFilter;
  songIds: string[];
  createdAt: string;
  updatedAt: string;
}

export interface UserPreferences {
  favoriteSongIds: string[];
  savedCollectionIds: string[];
  volume: number;
  shuffle: boolean;
  repeat: "off" | "all" | "one";
}
