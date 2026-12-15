export const BRAND_CONFIG = {
  name: "AUDIO",
  shortName: "AUDIO",
  tagline: "The desi vibe. Your playlist.",
  heroHeading: "Plug in. Pick the vibe. Party.",
  heroSubheading:
    "From Bollywood classics to Bhojpuri bangers, find the perfect soundtrack for every moment.",
  altHeroCopy: "Har mood ka apna gaana.",
  altSubheading:
    "Tell us the vibe. We'll build the perfect Hindi and Bhojpuri playlist for your moment.",
  description:
    "DESI AUX is a curated Hindi, English, Punjabi, Haryanvi, and Bhojpuri music-discovery and playlist experience. Pick your occasion, choose your vibe, and let the aux handle the rest.",
  supportedLanguages: ["hindi", "english", "punjabi", "haryanvi", "bhojpuri"] as const,
  theme: {
    ink: "#070707",
    surface: "#111111",
    surfaceElevated: "#161616",
    lime: "#c8ff00",
    limeMuted: "#3a4500",
    textPrimary: "#ffffff",
    textSecondary: "rgba(255, 255, 255, 0.72)",
    textMuted: "rgba(255, 255, 255, 0.45)",
    borderSubtle: "rgba(255, 255, 255, 0.14)",
    borderStrong: "rgba(255, 255, 255, 0.28)",
  },
  copyright: `© ${new Date().getFullYear()} DESI AUX. All rights reserved.`,
} as const;
