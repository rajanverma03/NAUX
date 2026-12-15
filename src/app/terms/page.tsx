import React from "react";
import type { Metadata } from "next";
import { BRAND_CONFIG } from "@/config/brand";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

export const metadata: Metadata = {
  title: "Terms",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-ink text-white">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-6 py-12 md:px-10">
        <h1 className="font-display text-5xl uppercase text-lime">TERMS OF USE</h1>
        <p className="mt-5 text-base leading-relaxed text-white/70">
          {BRAND_CONFIG.name} embeds official YouTube videos via the official YouTube
          IFrame Player API and links directly to YouTube for tracks without embedded
          playback. All music rights belong to their respective owners.
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}
