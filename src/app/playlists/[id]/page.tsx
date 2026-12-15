import React from "react";
import { PlaylistDetailClient } from "@/components/playlists/PlaylistDetailClient";

export function generateStaticParams() {
  return [{ id: "default" }];
}

export default function PlaylistDetailPage() {
  return <PlaylistDetailClient />;
}
