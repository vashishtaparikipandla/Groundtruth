"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import { useLanguage } from "@/components/LanguageContext";
import TermTooltip from "@/components/TermTooltip";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function HomePage() {
  const { t } = useLanguage();

  const storySteps: { step: 1 | 2 | 3 | 4; image: string; title: string; desc: string }[] = [
    {
      step: 1,
      image: `${BASE_PATH}/images/story-1.jpg`,
      title: t.home.step1Title,
      desc: t.home.step1Desc,
    },
    {
      step: 2,
      image: `${BASE_PATH}/images/story-2.jpg`,
      title: t.home.step2Title,
      desc: t.home.step2Desc,
    },
    {
      step: 3,
      image: `${BASE_PATH}/images/story-3.jpg`,
      title: t.home.step3Title,
      desc: t.home.step3Desc,
    },
    {
      step: 4,
      image: `${BASE_PATH}/images/story-4.jpg`,
      title: t.home.step4Title,
      desc: t.home.step4Desc,
    },
  ];

  const heroSceneCaption = t.home.scenes[0]?.caption ?? "";

  return (
    <div className="min-h-screen flex flex-col">
      {/* Uncluttered full-bleed editorial hero with single primary CTA */}
      <section className="relative min-h-[82vh] flex flex-col justify-between bg-[#11161B] text-[#FAF8F4] overflow-hidden">
        <SiteHeader overlay />

        <div className="absolute inset-0 z-0" aria-hidden="true">
          <img
            src={`${BASE_PATH}/images/hero-lake.jpg`}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#11161B]/92 via-[#11161B]/72 to-[#11161B]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#11161B]/85 via-transparent to-[#11161B]/45" />
        </div>

        <div
          id="main-content"
          className="relative z-10 max-w-6xl w-full mx-auto px-5 sm:px-8 pt-32 pb-10 sm:pt-40 sm:pb-14"
        >
          <h1 className="type-display text-[#FAF8F4] max-w-3xl reveal-up">{t.home.headline}</h1>

          <p className="mt-6 type-body text-stone-200 max-w-[58ch] reveal-up reveal-delay-1">
            {t.home.subhead}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6 reveal-up reveal-delay-2">
            <Link
              href="/check?intent=buy"
              className="btn-tactile min-h-12 inline-flex items-center gap-2.5 rounded-xl bg-white text-[#11161B] hover:bg-stone-100 px-6 py-3.5 type-body font-semibold shadow-sm"
            >
              <span>{t.home.primaryCta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <Link
              href="/check?intent=owner"
              className="type-body font-medium text-stone-200 hover:text-white underline underline-offset-4 transition-colors py-2"
            >
              {t.home.secondaryCta}
            </Link>
          </div>
        </div>

        <div className="relative z-10 max-w-6xl w-full mx-auto px-5 sm:px-8 pb-7 flex flex-col sm:flex-row sm:items-center justify-between gap-2 type-meta text-stone-300">
          <p>{heroSceneCaption}</p>
          <p>{t.home.pledge}</p>
        </div>
      </section>

      <main className="flex-1">
        {/* Section 2: Documentary Visual Story */}
        <section id="our-story" className="bg-[#F2EEE6] border-b border-[rgba(17,22,27,0.08)]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
            <div className="max-w-2xl">
              <h2 className="type-title text-[#11161B]">{t.home.visualStoryHeading}</h2>
              <p className="mt-2.5 type-body text-[#474F59]">{t.home.visualStorySub}</p>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {storySteps.map((item) => (
                <article
                  key={item.step}
                  className="bg-white rounded-2xl overflow-hidden shadow-xs border border-[rgba(17,22,27,0.08)] flex flex-col"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-stone-200">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5 flex-1">
                    <h3 className="type-body font-semibold text-[#11161B]">{item.title}</h3>
                    <p className="mt-1.5 type-meta text-[#474F59]">{item.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section 3: Start with what you need today */}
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

        {/* Section 4: Visual Real Traps Across India */}
        <section id="real-traps" className="border-t border-[rgba(17,22,27,0.08)] bg-white">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
            <div className="max-w-2xl">
              <h2 className="type-title text-[#11161B]">{t.home.casesHeading}</h2>
              <p className="mt-2 type-body text-[#474F59]">{t.home.casesSub}</p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
              <article className="flex flex-col justify-between rounded-2xl border border-[rgba(17,22,27,0.1)] bg-[#FAF8F4] overflow-hidden">
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden bg-stone-200">
                    <img
                      src={`${BASE_PATH}/images/hero-story.jpg`}
                      alt={t.home.case1Title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="type-body font-semibold text-[#11161B]">{t.home.case1Title}</h3>
                    <p className="mt-2 type-meta text-[#474F59]">{t.home.case1Body}</p>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <Link
                    href="/check?step=papers&city=hyderabad"
                    className="btn-tactile inline-flex items-center gap-1.5 type-meta font-semibold text-[#0D5C54] hover:underline py-1"
                  >
                    {t.home.case1Cta}
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>

              <article className="flex flex-col justify-between rounded-2xl border border-[rgba(17,22,27,0.1)] bg-[#FAF8F4] overflow-hidden">
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden bg-stone-200">
                    <img
                      src={`${BASE_PATH}/images/hero-drain.jpg`}
                      alt={t.home.case2Title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="type-body font-semibold text-[#11161B]">{t.home.case2Title}</h3>
                    <div className="mt-2 type-meta text-[#474F59]">
                      {t.home.case2Body}{" "}
                      <span className="inline-block ml-1">
                        (<TermTooltip term={t.terms.ftlLabel} explanation={t.terms.ftlTip} />)
                      </span>
                    </div>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <Link
                    href="/check?city=hyderabad&lat=17.4295&lon=78.3879&step=map"
                    className="btn-tactile inline-flex items-center gap-1.5 type-meta font-semibold text-[#0D5C54] hover:underline py-1"
                  >
                    {t.home.case2Cta}
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>

              <article className="flex flex-col justify-between rounded-2xl border border-[rgba(17,22,27,0.1)] bg-[#FAF8F4] overflow-hidden">
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden bg-stone-200">
                    <img
                      src={`${BASE_PATH}/images/trap-drain.jpg`}
                      alt={t.home.case3Title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="type-body font-semibold text-[#11161B]">{t.home.case3Title}</h3>
                    <div className="mt-2 type-meta text-[#474F59]">
                      {t.home.case3Body}{" "}
                      <span className="inline-block ml-1">
                        (
                        <TermTooltip
                          term={t.terms.rajakaluveLabel}
                          explanation={t.terms.rajakaluveTip}
                        />
                        )
                      </span>
                    </div>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <Link
                    href="/check?city=bengaluru&lat=12.9369&lon=77.6695&step=map"
                    className="btn-tactile inline-flex items-center gap-1.5 type-meta font-semibold text-[#0D5C54] hover:underline py-1"
                  >
                    {t.home.case3Cta}
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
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
