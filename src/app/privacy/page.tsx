import React from "react";
import type { Metadata } from "next";
import { BRAND_CONFIG } from "@/config/brand";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-ink text-white">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-6 py-12 md:px-10">
        <h1 className="font-display text-5xl uppercase text-lime">PRIVACY POLICY</h1>
        <p className="mt-5 text-base leading-relaxed text-white/70">
          {BRAND_CONFIG.name} does not require an account. Your favorites, custom
          playlists, and volume preferences are stored locally in your browser&apos;s
          localStorage.
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}
