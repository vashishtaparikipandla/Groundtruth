"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LANGUAGES, LangCode } from "@/data/i18n";
import { useLanguage } from "@/components/LanguageContext";

export default function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const pathname = usePathname();
  const { lang, setLang, t } = useLanguage();

  return (
    <header
      className={
        overlay
          ? "absolute top-0 left-0 right-0 z-40"
          : "border-b border-[rgba(17,22,27,0.08)] bg-[#FAF8F4]/95 backdrop-blur-xs sticky top-0 z-40"
      }
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 sm:h-18 flex items-center justify-between gap-2 sm:gap-4">
        <Link
          href="/"
          className={`inline-flex items-center gap-2 font-serif text-xl sm:text-2xl tracking-tight shrink-0 ${
            overlay ? "text-white" : "text-[#11161B]"
          }`}
        >
          <span
            className={`hidden sm:inline-flex w-7 h-7 rounded-md items-center justify-center font-sans text-[11px] font-bold ${
              overlay ? "bg-white text-[#11161B]" : "bg-[#0D5C54] text-white"
            }`}
          >
            GT
          </span>
          <span>{t.brand}</span>
        </Link>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-8 type-meta font-medium">
          <Link
            href="/#our-story"
            className={
              overlay
                ? "text-white/85 hover:text-white transition-colors"
                : "text-[#474F59] hover:text-[#11161B] transition-colors"
            }
          >
            {t.nav.howItWorks}
          </Link>
          <Link
            href="/#real-traps"
            className={
              overlay
                ? "text-white/85 hover:text-white transition-colors"
                : "text-[#474F59] hover:text-[#11161B] transition-colors"
            }
          >
            {t.nav.realTraps}
          </Link>
          <Link
            href="/watch"
            className={
              overlay
                ? "text-white/85 hover:text-white transition-colors"
                : pathname?.startsWith("/watch")
                ? "text-[#0D5C54] font-semibold"
                : "text-[#474F59] hover:text-[#11161B] transition-colors"
            }
          >
            {t.nav.protectLakes}
          </Link>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <label htmlFor="lang-select" className="sr-only">
            Language
          </label>
          <select
            id="lang-select"
            value={lang}
            onChange={(e) => setLang(e.target.value as LangCode)}
            className={`min-h-9 sm:min-h-10 max-w-[92px] sm:max-w-none rounded-lg px-2 sm:px-2.5 py-1.5 type-meta font-medium cursor-pointer border ${
              overlay
                ? "bg-black/45 text-white border-white/25"
                : "bg-white text-[#11161B] border-[rgba(17,22,27,0.16)]"
            }`}
          >
            {LANGUAGES.map((l) => (
              <option key={l.code} value={l.code} className="text-[#11161B] bg-white">
                {l.native}
              </option>
            ))}
          </select>

          <Link
            href="/check?intent=buy"
            className={`btn-tactile min-h-9 sm:min-h-10 inline-flex items-center rounded-lg px-3 sm:px-4 py-1.5 sm:py-2 type-meta font-semibold whitespace-nowrap ${
              overlay
                ? "bg-white text-[#11161B] hover:bg-stone-100"
                : "bg-[#0D5C54] text-white hover:bg-[#09453E]"
            }`}
          >
            {t.nav.cta}
          </Link>
        </div>
      </div>

      {/* Clean Mobile Link Strip */}
      <nav
        aria-label="Mobile"
        className={`flex md:hidden items-center justify-around px-3 py-1.5 type-meta border-t ${
          overlay
            ? "border-white/15 bg-black/35 text-white/90"
            : "border-[rgba(17,22,27,0.06)] bg-[#FAF8F4] text-[#474F59]"
        }`}
      >
        <Link href="/#our-story" className="px-2 py-1">
          {t.nav.howItWorks}
        </Link>
        <Link href="/#real-traps" className="px-2 py-1">
          {t.nav.realTraps}
        </Link>
        <Link href="/watch" className="px-2 py-1">
          {t.nav.protectLakes}
        </Link>
      </nav>
    </header>
  );
}
