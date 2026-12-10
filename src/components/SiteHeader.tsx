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
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
            className="hidden sm:block shrink-0"
          >
            <rect
              x="1.5"
              y="1.5"
              width="25"
              height="25"
              rx="5"
              fill={overlay ? "rgba(250,248,244,0.12)" : "#FAF8F4"}
              stroke={overlay ? "#FAF8F4" : "#0D5C54"}
              strokeWidth="1.75"
            />
            <path
              d="M9.5 2V13.5M18.5 2V15M2 8.5H26"
              stroke={overlay ? "rgba(250,248,244,0.55)" : "#B45309"}
              strokeWidth="1.35"
            />
            <path
              d="M2 14.5C6.5 11.8 11.5 12.2 15.5 14.6C19 16.7 22.8 16.5 26 14.3"
              stroke={overlay ? "#5EEAD4" : "#0D5C54"}
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M2.5 19.5H25.5M2.5 23H25.5"
              stroke={overlay ? "rgba(94,234,212,0.75)" : "#0D5C54"}
              strokeWidth="1.5"
            />
          </svg>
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
