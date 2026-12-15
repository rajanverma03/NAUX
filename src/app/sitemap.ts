import type { MetadataRoute } from "next";
import { COLLECTIONS } from "@/data/collections";
import { ARTISTS } from "@/data/artists";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://desiaux.local";

  const staticRoutes = ["", "/songs", "/search", "/about", "/privacy", "/terms"].map(
    (route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
    })
  );

  const collectionRoutes = COLLECTIONS.map((c) => ({
    url: `${baseUrl}/songs/${c.slug}`,
    lastModified: new Date(),
  }));

  const artistRoutes = ARTISTS.map((a) => ({
    url: `${baseUrl}/artists/${a.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...collectionRoutes, ...artistRoutes];
}
