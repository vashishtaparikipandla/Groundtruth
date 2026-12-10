"use client";

import React, { useSyncExternalStore } from "react";
import { Download, MapPin } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import WatchdogProtocol, { SAMPLE_WATCHDOG_FLAGS } from "@/components/WatchdogProtocol";
import { CityId, WatchdogFlag } from "@/data/auditRules";
import { LAKES_COLLECTION } from "@/lib/spatialAudit";
import { useLanguage } from "@/components/LanguageContext";
import TermTooltip from "@/components/TermTooltip";

const STORAGE_FLAGS_KEY = "groundtruth_watch_flags_v1";
const STORAGE_CONFIRMS_KEY = "groundtruth_watch_confirms_v1";
const STORAGE_CITY_KEY = "groundtruth_watch_city_v1";
const LOCAL_EVENT = "groundtruth-watch-storage";

function subscribeLocalStorage(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(LOCAL_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LOCAL_EVENT, callback);
  };
}

function writeStorage(key: string, value: string | null) {
  try {
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, value);
    window.dispatchEvent(new Event(LOCAL_EVENT));
  } catch {
    // Ignore storage quota errors
  }
}

export default function WatchPage() {
  const { t } = useLanguage();

  const rawCity = useSyncExternalStore(
    subscribeLocalStorage,
    () => window.localStorage.getItem(STORAGE_CITY_KEY),
    () => null
  );
  const cityId: CityId = rawCity === "bengaluru" ? "bengaluru" : "hyderabad";

  const rawFlags = useSyncExternalStore(
    subscribeLocalStorage,
    () => window.localStorage.getItem(STORAGE_FLAGS_KEY),
    () => null
  );
  const flags: WatchdogFlag[] = React.useMemo(() => {
    if (!rawFlags) return SAMPLE_WATCHDOG_FLAGS;
    try {
      const parsed = JSON.parse(rawFlags) as WatchdogFlag[];
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : SAMPLE_WATCHDOG_FLAGS;
    } catch {
      return SAMPLE_WATCHDOG_FLAGS;
    }
  }, [rawFlags]);

  const rawConfirms = useSyncExternalStore(
    subscribeLocalStorage,
    () => window.localStorage.getItem(STORAGE_CONFIRMS_KEY),
    () => null
  );
  const confirmedIds: Record<string, boolean> = React.useMemo(() => {
    if (!rawConfirms) return {};
    try {
      const parsed = JSON.parse(rawConfirms) as Record<string, boolean>;
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  }, [rawConfirms]);

  const setCityId = (nextCity: CityId) => {
    writeStorage(STORAGE_CITY_KEY, nextCity);
  };

  const handleAddFlag = (next: WatchdogFlag) => {
    writeStorage(STORAGE_FLAGS_KEY, JSON.stringify([next, ...flags]));
  };

  const handleConfirmFlag = (id: string) => {
    if (confirmedIds[id]) return;
    writeStorage(STORAGE_CONFIRMS_KEY, JSON.stringify({ ...confirmedIds, [id]: true }));
    const updated = flags.map((f) => {
      if (f.id !== id) return f;
      const count = f.corroborations + 1;
      return {
        ...f,
        corroborations: count,
        tier:
          count >= 2 && f.tier === "Tier 3: Unverified Citizen Flag"
            ? ("Tier 3: Steward-Corroborated (2+ Reviews)" as const)
            : f.tier,
      };
    });
    writeStorage(STORAGE_FLAGS_KEY, JSON.stringify(updated));
  };

  const handleResetReports = () => {
    writeStorage(STORAGE_FLAGS_KEY, null);
    writeStorage(STORAGE_CONFIRMS_KEY, null);
  };

  const hasCustomState =
    flags.length !== SAMPLE_WATCHDOG_FLAGS.length || Object.keys(confirmedIds).length > 0;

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
          evidenceSummary: t.watch.sampleSummaries[f.id] ?? f.evidenceSummary,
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
          key={cityId}
          cityId={cityId}
          onChangeCity={setCityId}
          flags={flags}
          confirmedIds={confirmedIds}
          hasCustomState={hasCustomState}
          onAddFlag={handleAddFlag}
          onConfirmFlag={handleConfirmFlag}
          onResetReports={handleResetReports}
        />

        {/* Visual Preview of Evidence Packet + Clear Tooltipped Exports */}
        <section className="mt-12 rounded-2xl border border-[rgba(17,22,27,0.12)] bg-white p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <h2 className="type-title text-[#11161B]">{t.watch.exportSectionTitle}</h2>
            <p className="mt-2.5 type-body text-[#474F59]">{t.watch.exportSectionSub}</p>

            <p className="mt-3 type-meta text-[#474F59]">
              {t.watch.formatsExplained}{" "}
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
              <p className="text-stone-300">
                {t.watch.sampleSummaries[sampleFlag.id] ?? sampleFlag.evidenceSummary}
              </p>
              <p className="text-stone-400 font-mono">
                {t.watch.sampleMetaLine(sampleFlag.corroborations)}
              </p>
            </div>
          </div>
        </section>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-2 type-meta text-[#666E78]">
          <span>{t.home.footerRight}</span>
          <a
            href="https://github.com/vashishtaparikipandla/Groundtruth#spatial-methodology--known-limitations"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-[#11161B]"
          >
            {t.check.methodologyLink}
          </a>
        </div>
      </main>
    </div>
  );
}
