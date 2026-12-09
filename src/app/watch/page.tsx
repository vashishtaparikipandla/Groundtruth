"use client";

import React, { useState } from "react";
import { Download, MapPin } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import WatchdogProtocol, { SAMPLE_WATCHDOG_FLAGS } from "@/components/WatchdogProtocol";
import { CityId, WatchdogFlag } from "@/data/auditRules";
import { LAKES_COLLECTION } from "@/lib/spatialAudit";
import { useLanguage } from "@/components/LanguageContext";
import TermTooltip from "@/components/TermTooltip";

export default function WatchPage() {
  const { t } = useLanguage();
  const [cityId, setCityId] = useState<CityId>("hyderabad");
  const [flags, setFlags] = useState<WatchdogFlag[]>(SAMPLE_WATCHDOG_FLAGS);

  const handleAddFlag = (next: WatchdogFlag) => {
    setFlags((prev) => [next, ...prev]);
  };

  const handleConfirmFlag = (id: string) => {
    setFlags((prev) =>
      prev.map((f) => {
        if (f.id !== id) return f;
        const count = f.corroborations + 1;
        return {
          ...f,
          corroborations: count,
          tier:
            count >= 2 && f.tier === "Tier 3: Unverified Citizen Flag"
              ? "Tier 3: Steward-Corroborated (2+ Reviews)"
              : f.tier,
        };
      })
    );
  };

  const downloadDataset = () => {
    const blob = new Blob([JSON.stringify(LAKES_COLLECTION, null, 2)], {
      type: "application/geo+json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "groundtruth-lakes-hyd-blr.geojson";
    a.click();
    URL.revokeObjectURL(url);
  };

  const downloadReports = () => {
    const cityFlags = flags.filter((f) => f.city === cityId);
    const fc = {
      type: "FeatureCollection",
      features: cityFlags.map((f) => ({
        type: "Feature",
        properties: {
          id: f.id,
          city: f.city,
          lakeName: f.lakeName,
          surveyRef: f.surveyRef,
          category: f.category,
          status: f.tier,
          observedDate: f.observedDate,
          localConfirmations: f.corroborations,
          evidenceSummary: f.evidenceSummary,
        },
        geometry: { type: "Point", coordinates: [f.lon, f.lat] },
      })),
    };
    const blob = new Blob([JSON.stringify(fc, null, 2)], { type: "application/geo+json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `groundtruth-reports-${cityId}.geojson`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const sampleFlag = flags.find((f) => f.city === cityId) ?? flags[0];

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      <main id="main-content" className="flex-1 max-w-6xl w-full mx-auto px-5 sm:px-8 py-10 sm:py-16">
        <div className="max-w-2xl mb-10">
          <h1 className="type-display text-[#11161B]">{t.watch.title}</h1>
          <p className="mt-4 type-body text-[#474F59]">{t.watch.subtitle}</p>
        </div>

        <WatchdogProtocol
          cityId={cityId}
          onChangeCity={setCityId}
          flags={flags}
          onAddFlag={handleAddFlag}
          onConfirmFlag={handleConfirmFlag}
        />

        {/* Visual Preview of Evidence Packet + Clear Tooltipped Exports */}
        <section className="mt-12 rounded-2xl border border-[rgba(17,22,27,0.12)] bg-white p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <h2 className="type-title text-[#11161B]">{t.watch.exportSectionTitle}</h2>
            <p className="mt-2.5 type-body text-[#474F59]">{t.watch.exportSectionSub}</p>

            <p className="mt-3 type-meta text-[#474F59]">
              Formats explained:{" "}
              <TermTooltip term={t.terms.kmlLabel} explanation={t.terms.kmlTip} />{" "}
              &amp;{" "}
              <TermTooltip term={t.terms.geojsonLabel} explanation={t.terms.geojsonTip} />
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={downloadReports}
                className="btn-tactile min-h-11 inline-flex items-center gap-2 rounded-xl border border-[rgba(17,22,27,0.2)] bg-white hover:bg-[#F2EEE6] text-[#11161B] px-4 py-2.5 type-meta font-semibold cursor-pointer"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                {t.watch.downloadReportsBtn}
              </button>
              <button
                type="button"
                onClick={downloadDataset}
                className="btn-tactile min-h-11 inline-flex items-center gap-2 rounded-xl bg-[#11161B] hover:bg-stone-800 text-white px-4 py-2.5 type-meta font-semibold cursor-pointer"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                {t.watch.downloadGeoJsonBtn(LAKES_COLLECTION.features.length)}
              </button>
            </div>
          </div>

          {/* Visual Sample Packet Preview */}
          <div className="lg:col-span-6 rounded-xl bg-[#11161B] text-[#FAF8F4] p-5">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/15">
              <span className="type-meta font-semibold text-white">{t.watch.samplePacketTitle}</span>
              <span className="type-meta font-mono text-[#5EEAD4]">
                {sampleFlag.lat.toFixed(4)}, {sampleFlag.lon.toFixed(4)}
              </span>
            </div>
            <div className="mt-4 space-y-2.5 type-meta">
              <div className="flex items-center gap-2 text-stone-200">
                <MapPin className="w-4 h-4 text-[#5EEAD4] shrink-0" aria-hidden="true" />
                <span>
                  <strong>{sampleFlag.lakeName}</strong> ({sampleFlag.surveyRef})
                </span>
              </div>
              <p className="text-stone-300">{sampleFlag.evidenceSummary}</p>
              <p className="text-stone-400 font-mono">
                Source: EC JRC Water (1984–2024) + {sampleFlag.corroborations} local checks ·
                Personal names: none
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
