import React from "react";
import type { Metadata } from "next";
import { BRAND_CONFIG } from "@/config/brand";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

export const metadata: Metadata = {
  title: "About",
  description: `About ${BRAND_CONFIG.name}`,
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-ink text-white">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-6 py-12 md:px-10">
        <h1 className="font-display text-5xl uppercase text-lime">ABOUT {BRAND_CONFIG.name}</h1>
        <p className="mt-5 text-lg leading-relaxed text-white/75">
          {BRAND_CONFIG.description}
        </p>
        <p className="mt-4 text-base leading-relaxed text-white/60">
          Every track on {BRAND_CONFIG.name} is curated exclusively in Hindi and Bhojpuri,
          with configurable best-part timestamps and playback powered by official YouTube
          uploads.
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}
