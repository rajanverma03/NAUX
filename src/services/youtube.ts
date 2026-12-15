import { Song } from "@/types/music";

export function getYouTubeSearchUrl(song: Pick<Song, "title" | "artists">): string {
  const query = encodeURIComponent(`${song.title} ${song.artists.join(" ")} official song`);
  return `https://www.youtube.com/results?search_query=${query}`;
}

export function getYouTubeWatchUrl(videoId: string, startAt = 0): string {
  const base = `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`;
  return startAt > 0 ? `${base}&t=${Math.floor(startAt)}s` : base;
}

export function getYouTubeThumbnail(videoId?: string): string | null {
  if (!videoId) return null;
  return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
}
