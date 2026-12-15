"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowLeft, LogOut, Menu, Search, X } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";

  return (
    <header className="sticky top-0 z-30 border-b border-[#e4e4e7] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10">
        <div className="flex items-center gap-2.5">
          {!isHome && (
            <button
              type="button"
              onClick={() => router.back()}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e4e4e7] bg-[#f4f4f5] text-[#0a0a0a] transition hover:border-[#0a0a0a]"
              aria-label="Go back"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
          )}
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 font-display text-2xl font-extrabold tracking-tight text-[#0a0a0a] transition hover:opacity-80"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#facc15] text-xs font-extrabold text-[#0a0a0a]">
              AU
            </span>
            {BRAND_CONFIG.shortName}
          </Link>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 text-sm font-medium text-[var(--text-secondary)] md:flex">
          <Link href="/" className="transition hover:text-[var(--text-primary)]">
            Home
          </Link>
          <Link href="/songs" className="transition hover:text-[var(--text-primary)]">
            Explore Songs
          </Link>
          <Link href="/songs?lang=hindi" className="transition hover:text-[var(--text-primary)]">
            Hindi
          </Link>
          <Link href="/songs?lang=bhojpuri" className="transition hover:text-[var(--text-primary)]">
            Bhojpuri
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/search"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-default)] bg-[var(--bg-subtle)] text-[var(--text-primary)] transition hover:border-[var(--brand-primary)]"
            aria-label="Search songs, artists, and collections"
          >
            <Search className="h-4 w-4" />
          </Link>

          {!isHome && (
            <Link
              href="/"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e4e4e7] bg-[#f4f4f5] text-[#0a0a0a] transition hover:border-[#0a0a0a]"
              aria-label="Exit to home"
              title="Exit to home"
            >
              <LogOut className="h-4 w-4" />
            </Link>
          )}

          <Link
            href="/#build-your-set"
            className="hidden rounded-xl bg-[var(--brand-primary)] px-5 py-2.5 font-display text-sm font-semibold text-[var(--brand-primary-foreground)] shadow-sm transition hover:bg-[var(--brand-primary-hover)] sm:inline-flex"
          >
            Build Your Set
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-default)] bg-[var(--bg-subtle)] text-[var(--text-primary)] md:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="border-t border-[var(--border-default)] bg-white px-6 py-5 md:hidden">
          <nav className="flex flex-col gap-4 font-display text-xl font-semibold text-[var(--text-primary)]">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="hover:text-[var(--text-secondary)]"
            >
              Home
            </Link>
            <Link
              href="/songs"
              onClick={() => setMobileOpen(false)}
              className="hover:text-[var(--text-secondary)]"
            >
              Explore Songs
            </Link>
            <Link
              href="/songs?lang=hindi"
              onClick={() => setMobileOpen(false)}
              className="hover:text-[var(--text-secondary)]"
            >
              Hindi
            </Link>
            <Link
              href="/songs?lang=bhojpuri"
              onClick={() => setMobileOpen(false)}
              className="hover:text-[var(--text-secondary)]"
            >
              Bhojpuri
            </Link>
            <Link
              href="/#build-your-set"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex justify-center rounded-xl bg-[var(--brand-primary)] px-6 py-3 text-base font-semibold text-[var(--brand-primary-foreground)]"
            >
              Build Your Set →
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
