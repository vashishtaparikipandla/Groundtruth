"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import { useLanguage } from "@/components/LanguageContext";
import { StoryIllustration } from "@/components/StoryIllustrations";
import TermTooltip from "@/components/TermTooltip";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const SCENE_IMAGES = [
  `${BASE_PATH}/images/hero-lake.jpg`,
  `${BASE_PATH}/images/hero-drain.jpg`,
  `${BASE_PATH}/images/hero-story.jpg`,
];

export default function HomePage() {
  const { t } = useLanguage();
  const [sceneIndex, setSceneIndex] = useState(0);

  const storySteps: { step: 1 | 2 | 3 | 4; title: string; desc: string }[] = [
    { step: 1, title: t.home.step1Title, desc: t.home.step1Desc },
    { step: 2, title: t.home.step2Title, desc: t.home.step2Desc },
    { step: 3, title: t.home.step3Title, desc: t.home.step3Desc },
    { step: 4, title: t.home.step4Title, desc: t.home.step4Desc },
  ];

  const activeScene = t.home.scenes[sceneIndex] || t.home.scenes[0];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Full-bleed switchable hero with overlaid header */}
      <section className="relative min-h-[86vh] flex flex-col justify-between bg-[#11161B] text-[#FAF8F4] overflow-hidden">
        <SiteHeader overlay />

        {/* Full-bleed background images with smooth crossfade */}
        <div className="absolute inset-0 z-0" aria-hidden="true">
          {SCENE_IMAGES.map((src, idx) => (
            <img
              key={src}
              src={src}
              alt=""
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                idx === sceneIndex ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
          {/* Scrim ensuring >=4.5:1 contrast for left-aligned editorial typography */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#11161B]/92 via-[#11161B]/72 to-[#11161B]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#11161B]/85 via-transparent to-[#11161B]/45" />
        </div>

        {/* Hero Foreground */}
        <div id="main-content" className="relative z-10 max-w-6xl w-full mx-auto px-5 sm:px-8 pt-32 pb-10 sm:pt-40 sm:pb-14">
          <h1 className="type-display text-[#FAF8F4] max-w-3xl reveal-up">
            {t.home.headline}
          </h1>

          <p className="mt-6 type-body text-stone-200 max-w-[58ch] reveal-up reveal-delay-1">
            {t.home.subhead}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4 reveal-up reveal-delay-2">
            <Link
              href="/check?intent=buy"
              className="btn-tactile min-h-12 inline-flex items-center gap-2.5 rounded-xl bg-white text-[#11161B] hover:bg-stone-100 px-6 py-3.5 type-body font-semibold shadow-sm"
            >
              <span>{t.home.primaryCta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <Link
              href="/check?intent=owner"
              className="btn-tactile min-h-12 inline-flex items-center rounded-xl border border-white/35 bg-black/25 hover:bg-black/45 text-white px-5 py-3.5 type-body font-medium"
            >
              {t.home.secondaryCta}
            </Link>
          </div>
        </div>

        {/* Interactive Background Switcher + Pledge Bar */}
        <div className="relative z-10 max-w-6xl w-full mx-auto px-5 sm:px-8 pb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Switch hero scene">
              {t.home.scenes.map((scene, idx) => (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => setSceneIndex(idx)}
                  aria-pressed={idx === sceneIndex}
                  className={`btn-tactile min-h-10 px-3.5 py-2 rounded-lg type-meta font-medium cursor-pointer border ${
                    idx === sceneIndex
                      ? "bg-white text-[#11161B] border-white"
                      : "bg-black/45 text-white/85 border-white/25 hover:bg-black/65"
                  }`}
                >
                  {scene.tabLabel}
                </button>
              ))}
            </div>
            <p className="mt-2.5 type-meta text-stone-300 max-w-xl">{activeScene.caption}</p>
          </div>

          <p className="type-meta text-stone-300">{t.home.pledge}</p>
        </div>
      </section>

      <main className="flex-1">
        {/* Section 2: Authentic Father Story (4-stage narrative, zero feature jargon) */}
        <section id="our-story" className="bg-[#F2EEE6] border-b border-[rgba(17,22,27,0.08)]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
            <div className="max-w-2xl">
              <h2 className="type-title text-[#11161B]">{t.home.visualStoryHeading}</h2>
              <p className="mt-2.5 type-body text-[#474F59]">{t.home.visualStorySub}</p>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {storySteps.map((item) => (
                <div key={item.step} className="bg-white rounded-2xl p-5 shadow-xs">
                  <StoryIllustration step={item.step} />
                  <h3 className="mt-4 type-body font-semibold text-[#11161B]">{item.title}</h3>
                  <p className="mt-1.5 type-meta text-[#474F59]">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 3: Start with what you need today (Standalone breathable section) */}
        <section className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <h2 className="type-title text-[#11161B]">{t.home.pathsHeading}</h2>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            <Link
              href="/check?intent=buy"
              className="group flex flex-col justify-between border-t-2 border-[#0D5C54] pt-5"
            >
              <div>
                <h3 className="type-body font-semibold text-[#11161B] group-hover:text-[#0D5C54] transition-colors">
                  {t.home.pathBuyTitle}
                </h3>
                <p className="mt-2 type-meta text-[#474F59]">{t.home.pathBuyDesc}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 type-meta font-semibold text-[#0D5C54]">
                {t.home.pathBuyCta}
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </Link>

            <Link
              href="/check?intent=owner"
              className="group flex flex-col justify-between border-t-2 border-[rgba(17,22,27,0.22)] hover:border-[#0D5C54] pt-5 transition-colors"
            >
              <div>
                <h3 className="type-body font-semibold text-[#11161B] group-hover:text-[#0D5C54] transition-colors">
                  {t.home.pathOwnerTitle}
                </h3>
                <p className="mt-2 type-meta text-[#474F59]">{t.home.pathOwnerDesc}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 type-meta font-semibold text-[#0D5C54]">
                {t.home.pathOwnerCta}
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </Link>

            <Link
              href="/watch"
              className="group flex flex-col justify-between border-t-2 border-[rgba(17,22,27,0.22)] hover:border-[#0D5C54] pt-5 transition-colors"
            >
              <div>
                <h3 className="type-body font-semibold text-[#11161B] group-hover:text-[#0D5C54] transition-colors">
                  {t.home.pathWatchTitle}
                </h3>
                <p className="mt-2 type-meta text-[#474F59]">{t.home.pathWatchDesc}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 type-meta font-semibold text-[#0D5C54]">
                {t.home.pathWatchCta}
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </section>

        {/* Section 4: Separate Documented Traps Section with Tooltips */}
        <section id="real-traps" className="border-t border-[rgba(17,22,27,0.08)] bg-white">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
            <div className="max-w-2xl">
              <h2 className="type-title text-[#11161B]">{t.home.casesHeading}</h2>
              <p className="mt-2 type-body text-[#474F59]">{t.home.casesSub}</p>
            </div>

            <div className="mt-10 divide-y divide-[rgba(17,22,27,0.1)] border-y border-[rgba(17,22,27,0.1)]">
              <div className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-center">
                <h3 className="md:col-span-4 type-body font-semibold text-[#11161B]">
                  {t.home.case1Title}
                </h3>
                <p className="md:col-span-5 type-meta text-[#474F59]">{t.home.case1Body}</p>
                <div className="md:col-span-3 md:text-right">
                  <Link
                    href="/check?step=papers&city=hyderabad"
                    className="btn-tactile inline-flex items-center gap-1.5 type-meta font-semibold text-[#0D5C54] hover:underline py-2"
                  >
                    {t.home.case1Cta}
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-center">
                <h3 className="md:col-span-4 type-body font-semibold text-[#11161B]">
                  {t.home.case2Title}
                </h3>
                <div className="md:col-span-5 type-meta text-[#474F59]">
                  {t.home.case2Body}{" "}
                  <span className="inline-block ml-1">
                    (<TermTooltip term={t.terms.ftlLabel} explanation={t.terms.ftlTip} />)
                  </span>
                </div>
                <div className="md:col-span-3 md:text-right">
                  <Link
                    href="/check?city=hyderabad&lat=17.4295&lon=78.3879&step=map"
                    className="btn-tactile inline-flex items-center gap-1.5 type-meta font-semibold text-[#0D5C54] hover:underline py-2"
                  >
                    {t.home.case2Cta}
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-center">
                <h3 className="md:col-span-4 type-body font-semibold text-[#11161B]">
                  {t.home.case3Title}
                </h3>
                <div className="md:col-span-5 type-meta text-[#474F59]">
                  {t.home.case3Body}{" "}
                  <span className="inline-block ml-1">
                    (<TermTooltip term={t.terms.rajakaluveLabel} explanation={t.terms.rajakaluveTip} />)
                  </span>
                </div>
                <div className="md:col-span-3 md:text-right">
                  <Link
                    href="/check?city=bengaluru&lat=12.9369&lon=77.6695&step=map"
                    className="btn-tactile inline-flex items-center gap-1.5 type-meta font-semibold text-[#0D5C54] hover:underline py-2"
                  >
                    {t.home.case3Cta}
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Closing Public Commons Band */}
        <section className="bg-[#11161B] text-[#FAF8F4] py-16">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-[58ch]">
              <h2 className="type-title">{t.home.commonsHeading}</h2>
              <p className="mt-3 type-body text-stone-300">{t.home.commonsBody}</p>
            </div>
            <Link
              href="/check?intent=buy"
              className="btn-tactile min-h-12 shrink-0 inline-flex items-center gap-2 rounded-xl bg-white text-[#11161B] hover:bg-stone-200 px-6 py-3 type-body font-semibold"
            >
              {t.home.primaryCta}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-[rgba(17,22,27,0.08)] bg-[#FAF8F4]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-6 flex flex-wrap items-center justify-between gap-3 type-meta text-[#666E78]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>{t.home.footerLeft}</span>
            <a
              href="https://github.com/vashishtaparikipandla/Groundtruth"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-[#11161B]"
            >
              GitHub
            </a>
          </div>
          <span>{t.home.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
