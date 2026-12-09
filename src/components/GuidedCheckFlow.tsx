"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import * as maplibregl from "maplibre-gl";
import { useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  MapPin,
  Search,
  ShieldAlert,
} from "lucide-react";
import { CITIES, CityId } from "@/data/auditRules";
import {
  LAKES_COLLECTION,
  SpatialAuditResult,
  buildLakeBuffersGeoJSON,
  parseCoordinatesInput,
  runSpatialAudit,
} from "@/lib/spatialAudit";
import { useLanguage } from "@/components/LanguageContext";
import TermTooltip from "@/components/TermTooltip";

type Step = "locate" | "map" | "papers" | "verdict";
type AnswerState = "pass" | "fail" | "unchecked";

interface GeocodeSuggestion {
  label: string;
  lat: number;
  lon: number;
  source: string;
}

const RISK_STYLES: Record<SpatialAuditResult["riskLevel"], { pill: string; bg: string }> = {
  inside_ftl: { pill: "bg-red-700 text-white", bg: "bg-red-50/75" },
  inside_buffer: { pill: "bg-amber-700 text-white", bg: "bg-amber-50/75" },
  watch_zone: { pill: "bg-yellow-700 text-white", bg: "bg-yellow-50/65" },
  outside_mapped: { pill: "bg-[#0D5C54] text-white", bg: "bg-[#F2EEE6]" },
};

export default function GuidedCheckFlow() {
  const searchParams = useSearchParams();
  const { t } = useLanguage();

  const initialCity = (
    searchParams.get("city") === "bengaluru" ? "bengaluru" : "hyderabad"
  ) as CityId;
  const initialLat = Number.parseFloat(searchParams.get("lat") || "");
  const initialLon = Number.parseFloat(searchParams.get("lon") || "");
  const hasCoords = !Number.isNaN(initialLat) && !Number.isNaN(initialLon);
  const paramStep = searchParams.get("step");
  const initialStep: Step =
    paramStep === "papers"
      ? "papers"
      : paramStep === "map" || hasCoords
      ? "map"
      : "locate";

  const [cityId, setCityId] = useState<CityId>(initialCity);
  const [step, setStep] = useState<Step>(initialStep);
  const [pin, setPin] = useState<{ lat: number; lon: number }>({
    lat: hasCoords ? initialLat : CITIES[initialCity].hotspots[0].lat,
    lon: hasCoords ? initialLon : CITIES[initialCity].hotspots[0].lon,
  });
  const [locationLabel, setLocationLabel] = useState<string>(
    hasCoords
      ? `${initialLat.toFixed(4)}, ${initialLon.toFixed(4)}`
      : CITIES[initialCity].hotspots[0].label
  );

  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<GeocodeSuggestion[]>([]);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);

  // Map refs used cleanly in BOTH Step 1 (live preview map) and Step 2 (interactive audit map)
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markerRef = useRef<maplibregl.Marker | null>(null);
  const [basemap, setBasemap] = useState<"satellite" | "street">("satellite");
  const [showWaterHistory, setShowWaterHistory] = useState(true);
  const [mapReady, setMapReady] = useState(false);

  const questions = t.check.questions;
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, AnswerState>>(() =>
    Object.fromEntries(t.check.questions.map((q) => [q.id, "unchecked"]))
  );
  const [copied, setCopied] = useState(false);

  const city = CITIES[cityId];
  const localizedCity = t.cities[cityId];
  const buffersGeoJSON = useMemo(() => buildLakeBuffersGeoJSON(), []);
  const auditResult = useMemo(() => runSpatialAudit(pin.lon, pin.lat), [pin.lon, pin.lat]);

  // Mount MapLibre whenever Step 1 ("locate") OR Step 2 ("map") is active
  const mapVisible = step === "locate" || step === "map";

  useEffect(() => {
    if (!mapVisible || !mapContainerRef.current) return;
    if (mapRef.current) return;

    maplibregl.setWorkerUrl("/maplibre-gl-worker.mjs");

    const map = new maplibregl.Map({
      container: mapContainerRef.current,
      style: {
        version: 8,
        sources: {
          "carto-street": {
            type: "raster",
            tiles: ["https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png"],
            tileSize: 256,
            attribution: "&copy; OpenStreetMap &copy; CARTO",
          },
          "esri-satellite": {
            type: "raster",
            tiles: [
              "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
            ],
            tileSize: 256,
            attribution: "&copy; Esri World Imagery",
          },
          "jrc-surface-water": {
            type: "raster",
            tiles: [
              "https://storage.googleapis.com/water-world/tiles2024/occurrence/{z}/{x}/{y}.png",
            ],
            tileSize: 256,
            maxzoom: 13,
            attribution: "&copy; EC JRC / Copernicus (1984–2024)",
          },
        },
        layers: [
          {
            id: "layer-street",
            type: "raster",
            source: "carto-street",
            layout: { visibility: "none" },
          },
          {
            id: "layer-satellite",
            type: "raster",
            source: "esri-satellite",
            layout: { visibility: "visible" },
          },
          {
            id: "layer-jrc-water",
            type: "raster",
            source: "jrc-surface-water",
            paint: { "raster-opacity": 0.72 },
          },
        ],
      },
      center: [pin.lon, pin.lat],
      zoom: step === "locate" ? 12.6 : 13.8,
    });

    map.addControl(new maplibregl.NavigationControl(), "top-right");

    map.on("load", () => {
      map.addSource("lake-buffers", { type: "geojson", data: buffersGeoJSON });
      map.addLayer({
        id: "lake-buffers-fill",
        type: "fill",
        source: "lake-buffers",
        paint: { "fill-color": "#D97706", "fill-opacity": 0.16 },
      });
      map.addLayer({
        id: "lake-buffers-outline",
        type: "line",
        source: "lake-buffers",
        paint: { "line-color": "#F59E0B", "line-width": 2, "line-dasharray": [2, 2] },
      });

      map.addSource("lakes-ftl", { type: "geojson", data: LAKES_COLLECTION });
      map.addLayer({
        id: "lakes-ftl-fill",
        type: "fill",
        source: "lakes-ftl",
        paint: { "fill-color": "#0D5C54", "fill-opacity": 0.35 },
      });
      map.addLayer({
        id: "lakes-ftl-outline",
        type: "line",
        source: "lakes-ftl",
        paint: { "line-color": "#14B8A6", "line-width": 2 },
      });

      const marker = new maplibregl.Marker({ color: "#B91C1C", draggable: true })
        .setLngLat([pin.lon, pin.lat])
        .addTo(map);

      marker.on("dragend", () => {
        const ll = marker.getLngLat();
        const lat = Number(ll.lat.toFixed(5));
        const lon = Number(ll.lng.toFixed(5));
        setPin({ lat, lon });
        setLocationLabel(`${lat.toFixed(4)}, ${lon.toFixed(4)}`);
        setStep("map");
      });

      map.on("click", (e: maplibregl.MapMouseEvent) => {
        const lat = Number(e.lngLat.lat.toFixed(5));
        const lon = Number(e.lngLat.lng.toFixed(5));
        marker.setLngLat([lon, lat]);
        setPin({ lat, lon });
        setLocationLabel(`${lat.toFixed(4)}, ${lon.toFixed(4)}`);
        setStep("map");
      });

      markerRef.current = marker;
      setMapReady(true);
    });

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
      setMapReady(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mapVisible]);

  // Smoothly fly map when city/pin changes and resize on step switch
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;
    map.resize();
    if (markerRef.current) {
      markerRef.current.setLngLat([pin.lon, pin.lat]);
    }
    map.flyTo({
      center: [pin.lon, pin.lat],
      zoom: step === "locate" ? 12.6 : 13.8,
      duration: 700,
    });
  }, [pin.lon, pin.lat, step, mapReady]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;
    map.setLayoutProperty("layer-street", "visibility", basemap === "street" ? "visible" : "none");
    map.setLayoutProperty(
      "layer-satellite",
      "visibility",
      basemap === "satellite" ? "visible" : "none"
    );
    map.setLayoutProperty("layer-jrc-water", "visibility", showWaterHistory ? "visible" : "none");
  }, [basemap, showWaterHistory, mapReady]);

  const handleCityContextChange = (nextCity: CityId) => {
    setCityId(nextCity);
    const first = CITIES[nextCity].hotspots[0];
    setPin({ lat: first.lat, lon: first.lon });
    setLocationLabel(first.label);
    setSuggestions([]);
  };

  const selectLocation = (lat: number, lon: number, label: string, nextCity?: CityId) => {
    if (nextCity) {
      setCityId(nextCity);
    } else if (lat > 15) {
      setCityId("hyderabad");
    } else {
      setCityId("bengaluru");
    }
    setPin({ lat, lon });
    setLocationLabel(label);
    setSuggestions([]);
    setSearchError(null);
    setStep("map");
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setSearchError(null);

    const coords = parseCoordinatesInput(query);
    if (coords) {
      selectLocation(coords.lat, coords.lon, `${coords.lat.toFixed(4)}, ${coords.lon.toFixed(4)}`);
      return;
    }

    if (query.trim().length < 2) {
      setSearchError(t.check.step1Hint);
      return;
    }

    setSearching(true);
    try {
      const res = await fetch(`/api/geocode?q=${encodeURIComponent(query.trim())}`);
      const data = (await res.json()) as { results: GeocodeSuggestion[] };
      if (!data.results || data.results.length === 0) {
        setSearchError(t.check.step1Hint);
        setSuggestions([]);
      } else {
        setSuggestions(data.results);
      }
    } catch {
      setSearchError(t.check.step1Hint);
    } finally {
      setSearching(false);
    }
  };

  const currentQ = questions[qIndex];
  const answerStats = useMemo(() => {
    let passed = 0;
    let flagged = 0;
    let pending = 0;
    for (const q of questions) {
      if (answers[q.id] === "pass") passed++;
      else if (answers[q.id] === "fail") flagged++;
      else pending++;
    }
    return {
      passed,
      flagged,
      pending,
      ready: passed === questions.length,
    };
  }, [answers, questions]);

  const setPaperAnswer = (val: AnswerState) => {
    setAnswers((prev) => ({ ...prev, [currentQ.id]: val }));
  };

  const localizedRiskBody = useMemo(() => {
    const lakeName = auditResult.nearestLake?.name ?? "Lake";
    const dist = auditResult.distanceMeters ?? 0;
    if (auditResult.riskLevel === "inside_ftl") return t.check.riskBodies.inside_ftl(lakeName);
    if (auditResult.riskLevel === "inside_buffer") {
      return t.check.riskBodies.inside_buffer(lakeName, dist, auditResult.bufferMeters);
    }
    if (auditResult.riskLevel === "watch_zone") return t.check.riskBodies.watch_zone(lakeName, dist);
    return t.check.riskBodies.outside_mapped(lakeName, dist, auditResult.mappedLakeCount);
  }, [auditResult, t]);

  const buildWhatsAppSummary = () => {
    const statusLine = answerStats.ready
      ? t.check.readyTitle
      : `${t.check.holdTitle} (${answerStats.flagged} flagged, ${answerStats.pending} pending)`;
    const unmet = questions
      .filter((q) => answers[q.id] !== "pass")
      .map((q, i) => `${i + 1}. ${q.loopholeExposed}`)
      .join("\n");

    return `GroundTruth (${localizedCity.name}, ${localizedCity.state})\n${t.check.verdictLocationPrefix} ${locationLabel} (${pin.lat.toFixed(
      4
    )}, ${pin.lon.toFixed(4)})\n${t.check.riskHeadlines[auditResult.riskLevel]} (${
      auditResult.distanceMeters ?? "?"
    } m)\n${statusLine}${unmet ? `\n\n${unmet}` : ""}`;
  };

  const handleCopySummary = async () => {
    await navigator.clipboard.writeText(buildWhatsAppSummary());
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownloadJson = () => {
    const payload = {
      tool: "GroundTruth Client-Side Pre-Advance Audit",
      generatedAt: new Date().toISOString(),
      location: { label: locationLabel, lat: pin.lat, lon: pin.lon, city: city.name, state: city.state },
      spatialAudit: auditResult,
      paperAuditVerdict: answerStats,
      checks: questions.map((q) => ({
        question: q.title,
        status: answers[q.id],
        statePortalGuidance: q.stateNote[cityId],
      })),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `groundtruth-check-${cityId}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const riskStyle = RISK_STYLES[auditResult.riskLevel];
  const riskHeadline = t.check.riskHeadlines[auditResult.riskLevel];
  const stepOrder: Step[] = ["locate", "map", "papers"];

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 sm:py-12">
      {/* Clean Stepper */}
      <nav aria-label="Check progress" className="mb-8">
        <ol className="flex flex-wrap items-center gap-2 sm:gap-4 type-meta">
          {[
            { id: "locate" as Step, label: t.check.step1Label },
            { id: "map" as Step, label: t.check.step2Label },
            { id: "papers" as Step, label: t.check.step3Label },
          ].map((item, idx) => {
            const active = step === item.id || (item.id === "papers" && step === "verdict");
            const done = stepOrder.indexOf(step === "verdict" ? "papers" : step) > idx;
            return (
              <li key={item.id} className="flex items-center gap-2 sm:gap-4">
                <button
                  type="button"
                  onClick={() => setStep(item.id)}
                  className={`btn-tactile min-h-10 px-3.5 py-2 rounded-lg font-medium cursor-pointer ${
                    active
                      ? "bg-[#11161B] text-white"
                      : done
                      ? "bg-[#E7F0EE] text-[#0D5C54]"
                      : "text-[#666E78] hover:bg-[#F2EEE6]"
                  }`}
                >
                  {item.label}
                </button>
                {idx < 2 && <span className="text-stone-400" aria-hidden="true">/</span>}
              </li>
            );
          })}
        </ol>
      </nav>

      {/* SHARED STEP 1 + STEP 2 LAYOUT WITH LIVE INTERACTIVE MAP */}
      {mapVisible && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* LEFT PANEL: Step 1 Search OR Step 2 Verdict */}
          <div className="lg:col-span-5">
            {step === "locate" ? (
              <div>
                <h1 className="type-title text-[#11161B]">{t.check.step1Title}</h1>
                <p id="place-search-hint" className="mt-2.5 type-body text-[#474F59]">
                  {t.check.step1Hint}
                </p>

                {/* Contextual City Filter inside the search box header */}
                <div className="mt-6 bg-white rounded-2xl border border-[rgba(17,22,27,0.12)] p-4 sm:p-5 shadow-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="type-meta font-semibold text-[#474F59]">
                      {t.check.cityContextLabel}
                    </span>
                    <div className="inline-flex rounded-lg bg-[#F2EEE6] p-0.5 type-meta">
                      {(["hyderabad", "bengaluru"] as CityId[]).map((id) => (
                        <button
                          key={id}
                          type="button"
                          onClick={() => handleCityContextChange(id)}
                          className={`px-3 py-1 rounded-md font-semibold cursor-pointer ${
                            cityId === id
                              ? "bg-[#11161B] text-white"
                              : "text-[#474F59] hover:text-[#11161B]"
                          }`}
                        >
                          {t.cities[id].name}
                        </button>
                      ))}
                    </div>
                  </div>

                  <search className="block">
                    <form onSubmit={handleSearch} className="flex flex-col gap-2.5">
                      <label htmlFor="place-search" className="sr-only">
                        {t.check.searchPlaceholder}
                      </label>
                      <input
                        id="place-search"
                        name="q"
                        type="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        aria-describedby="place-search-hint"
                        placeholder={t.check.searchPlaceholder}
                        className="w-full min-h-12 rounded-xl border border-[rgba(17,22,27,0.2)] bg-[#FAF8F4] px-4 py-3 type-body text-[#11161B]"
                      />
                      <button
                        type="submit"
                        disabled={searching}
                        className="btn-tactile min-h-12 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0D5C54] hover:bg-[#09453E] text-white px-5 py-3 type-body font-semibold cursor-pointer"
                      >
                        <Search className="w-4 h-4" aria-hidden="true" />
                        <span>{searching ? t.check.searching : t.check.searchBtn}</span>
                      </button>
                    </form>
                  </search>

                  {searchError && (
                    <p role="alert" className="mt-3 type-meta text-red-700 font-medium">
                      {searchError}
                    </p>
                  )}

                  {suggestions.length > 0 && (
                    <ul className="mt-3 rounded-xl border border-[rgba(17,22,27,0.14)] bg-white divide-y divide-[rgba(17,22,27,0.08)] overflow-hidden">
                      {suggestions.map((s, idx) => (
                        <li key={`${s.label}-${idx}`}>
                          <button
                            type="button"
                            onClick={() => selectLocation(s.lat, s.lon, s.label)}
                            className="w-full text-left px-3.5 py-3 hover:bg-[#F2EEE6] flex items-center justify-between gap-3 cursor-pointer"
                          >
                            <span className="type-meta text-[#11161B] font-medium">{s.label}</span>
                            <span className="type-meta text-[#666E78] shrink-0">{s.source}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Real Examples Showing What Clicking Reveals */}
                <div className="mt-6">
                  <p className="type-meta font-semibold text-[#474F59] mb-2.5">
                    {t.check.exampleCardsTitle}
                  </p>
                  <div className="space-y-2.5">
                    {city.hotspots.map((h) => (
                      <button
                        key={h.label}
                        type="button"
                        onClick={() => selectLocation(h.lat, h.lon, h.label, cityId)}
                        className="btn-tactile w-full text-left rounded-xl border border-[rgba(17,22,27,0.12)] bg-white hover:border-[#0D5C54] p-3.5 flex items-center justify-between gap-3 cursor-pointer"
                      >
                        <div className="flex items-start gap-2.5">
                          <MapPin className="w-4 h-4 text-[#0D5C54] shrink-0 mt-1" aria-hidden="true" />
                          <div>
                            <span className="block type-body font-semibold text-[#11161B]">
                              {h.label}
                            </span>
                            <span className="block type-meta text-[#474F59]">{h.note}</span>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#0D5C54] shrink-0" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <h1 className="type-title text-[#11161B]">{t.check.step2Title}</h1>
                </div>

                <div className={`rounded-2xl p-5 sm:p-6 ${riskStyle.bg}`}>
                  <span
                    className={`inline-block type-meta font-semibold px-3 py-1 rounded-md ${riskStyle.pill}`}
                  >
                    {riskHeadline}
                  </span>

                  <p className="mt-4 type-body text-[#11161B]">{localizedRiskBody}</p>

                  <dl className="mt-5 grid grid-cols-2 gap-3 type-meta">
                    <div className="bg-white/90 rounded-xl p-3">
                      <dt className="text-[#666E78]">{t.check.nearestLakeLabel}</dt>
                      <dd className="mt-0.5 type-body font-semibold text-[#11161B]">
                        {auditResult.nearestLake ? auditResult.nearestLake.name : "—"}
                      </dd>
                    </div>
                    <div className="bg-white/90 rounded-xl p-3">
                      <dt className="text-[#666E78]">{t.check.distanceLabel}</dt>
                      <dd className="mt-0.5 type-body font-semibold font-mono tabular-nums text-[#11161B]">
                        {auditResult.distanceMeters !== null ? `${auditResult.distanceMeters} m` : "—"}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-4 type-meta text-[#474F59]">
                    Plain meaning:{" "}
                    <TermTooltip term={t.terms.ftlLabel} explanation={t.terms.ftlTip} />{" "}
                    &amp;{" "}
                    <TermTooltip term={t.terms.bufferLabel} explanation={t.terms.bufferTip} />
                    {cityId === "bengaluru" && (
                      <>
                        {" · "}
                        <TermTooltip
                          term={t.terms.rajakaluveLabel}
                          explanation={t.terms.rajakaluveTip}
                        />
                      </>
                    )}
                  </div>

                  <div className="mt-6 flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={() => setStep("papers")}
                      className="btn-tactile min-h-12 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0D5C54] hover:bg-[#09453E] text-white px-5 py-3 type-body font-semibold cursor-pointer"
                    >
                      <span>{t.check.nextToPapers}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setStep("locate")}
                        className="min-h-10 inline-flex items-center gap-1.5 type-meta font-medium text-[#474F59] hover:text-[#11161B] cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                        {t.check.backToLocation}
                      </button>

                      <a
                        href={city.portals[0].url}
                        target="_blank"
                        rel="noreferrer"
                        className="min-h-10 inline-flex items-center gap-1.5 type-meta font-semibold text-[#0D5C54] hover:underline"
                      >
                        {t.check.verifyPortalPrefix} {city.portals[0].label}
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT PANEL: Live Satellite + 40-Year Water Map (Visible in BOTH Step 1 preview & Step 2 audit!) */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="type-meta font-medium text-[#474F59]">
                {step === "locate"
                  ? `${t.check.previewLabel} · ${localizedCity.name}`
                  : `${t.check.checkingPrefix} ${locationLabel}`}
              </span>

              <div className="flex flex-wrap items-center gap-3">
                <label className="inline-flex items-center gap-2 type-meta font-medium text-[#11161B] cursor-pointer min-h-10">
                  <input
                    type="checkbox"
                    checked={showWaterHistory}
                    onChange={(e) => setShowWaterHistory(e.target.checked)}
                    className="w-4 h-4 accent-[#0D5C54]"
                  />
                  <span>{t.check.waterToggle}</span>
                </label>

                <div className="inline-flex rounded-lg border border-[rgba(17,22,27,0.16)] bg-white p-0.5 type-meta">
                  <button
                    type="button"
                    onClick={() => setBasemap("satellite")}
                    className={`px-3 py-1 rounded-md font-medium cursor-pointer ${
                      basemap === "satellite" ? "bg-[#11161B] text-white" : "text-[#474F59]"
                    }`}
                  >
                    {t.check.satToggle}
                  </button>
                  <button
                    type="button"
                    onClick={() => setBasemap("street")}
                    className={`px-3 py-1 rounded-md font-medium cursor-pointer ${
                      basemap === "street" ? "bg-[#11161B] text-white" : "text-[#474F59]"
                    }`}
                  >
                    {t.check.streetToggle}
                  </button>
                </div>
              </div>
            </div>

            <div className="relative w-full h-[440px] sm:h-[540px] rounded-2xl overflow-hidden bg-stone-200 border border-[rgba(17,22,27,0.12)]">
              <div ref={mapContainerRef} className="w-full h-full" />
              <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs rounded-lg px-3 py-2 type-meta text-[#383F48] shadow-sm space-y-1">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-xs bg-[#0D5C54]/50 border border-[#14B8A6] inline-block" />
                  <span>{t.check.legendLake}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-xs bg-amber-500/30 border border-dashed border-amber-500 inline-block" />
                  <span>{t.check.legendBuffer}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-xs bg-indigo-700/70 inline-block" />
                  <span>{t.check.legendWater}</span>
                </div>
              </div>
            </div>

            <p className="type-meta text-[#666E78]">{t.check.tapPinHint}</p>
          </div>
        </section>
      )}

      {/* STEP 3: SELLER'S PAPERS (1 QUESTION AT A TIME) */}
      {step === "papers" && (
        <section className="max-w-2xl">
          <div className="flex items-center justify-between gap-4 mb-4">
            <span className="type-meta font-mono font-semibold text-[#0D5C54] tabular-nums">
              {t.check.checkCounter(qIndex + 1, questions.length, localizedCity.state)}
            </span>
            <button
              type="button"
              onClick={() => setStep("map")}
              className="type-meta font-medium text-[#474F59] hover:text-[#11161B] underline cursor-pointer py-1"
            >
              {t.check.backToMap}
            </button>
          </div>

          <div className="w-full h-1.5 rounded-full bg-[#E6E1D6] overflow-hidden mb-7">
            <div
              className="h-full bg-[#0D5C54] transition-all duration-200"
              style={{ width: `${((qIndex + 1) / questions.length) * 100}%` }}
            />
          </div>

          <h1 className="type-title text-[#11161B]">{t.check.step3Title}</h1>
          <p className="mt-1.5 type-body text-[#474F59]">{t.check.step3Sub}</p>

          <div className="mt-6 rounded-2xl bg-white border border-[rgba(17,22,27,0.12)] p-6 sm:p-8 shadow-xs">
            <h2 className="type-body text-lg font-semibold text-[#11161B] leading-snug">
              {currentQ.title}
            </h2>

            <p className="mt-3 type-meta text-[#474F59]">{currentQ.whyItMatters}</p>

            {currentQ.id === "thirty_year_ec" && (
              <p className="mt-2 type-meta text-[#474F59]">
                <TermTooltip term={t.terms.ecLabel} explanation={t.terms.ecTip} />
              </p>
            )}

            <div className="mt-4 rounded-xl bg-[#F2EEE6] px-4 py-3 type-meta text-[#2D333B]">
              <strong className="text-[#0D5C54]">
                {t.check.stateActionLabel(localizedCity.state)}
              </strong>{" "}
              {currentQ.stateNote[cityId]}
            </div>

            <fieldset className="mt-6">
              <legend className="sr-only">{currentQ.title}</legend>
              <div className="grid grid-cols-1 gap-2.5">
                {[
                  {
                    val: "pass" as AnswerState,
                    label: t.check.yesVerified,
                    activeCls: "bg-[#0D5C54] text-white border-[#0D5C54]",
                  },
                  {
                    val: "fail" as AnswerState,
                    label: t.check.noFlag,
                    activeCls: "bg-red-700 text-white border-red-700",
                  },
                  {
                    val: "unchecked" as AnswerState,
                    label: t.check.notYet,
                    activeCls: "bg-[#11161B] text-white border-[#11161B]",
                  },
                ].map((opt) => {
                  const active = answers[currentQ.id] === opt.val;
                  return (
                    <button
                      key={opt.val}
                      type="button"
                      onClick={() => setPaperAnswer(opt.val)}
                      className={`btn-tactile min-h-12 w-full text-left px-4 py-3 rounded-xl border type-meta font-semibold flex items-center justify-between cursor-pointer ${
                        active
                          ? opt.activeCls
                          : "bg-white text-[#11161B] border-[rgba(17,22,27,0.18)] hover:bg-[#FAF8F4]"
                      }`}
                    >
                      <span>{opt.label}</span>
                      {active && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="mt-7 pt-5 border-t border-[rgba(17,22,27,0.08)] flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={qIndex === 0}
                onClick={() => setQIndex((i) => Math.max(0, i - 1))}
                className="btn-tactile min-h-11 px-4 py-2 rounded-xl border border-[rgba(17,22,27,0.15)] type-meta font-medium text-[#474F59] disabled:opacity-40 cursor-pointer"
              >
                {t.check.prevQ}
              </button>

              {qIndex < questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setQIndex((i) => i + 1)}
                  className="btn-tactile min-h-11 inline-flex items-center gap-2 rounded-xl bg-[#11161B] hover:bg-stone-800 text-white px-5 py-2.5 type-meta font-semibold cursor-pointer"
                >
                  <span>{t.check.nextQ}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setStep("verdict")}
                  className="btn-tactile min-h-11 inline-flex items-center gap-2 rounded-xl bg-[#0D5C54] hover:bg-[#09453E] text-white px-5 py-2.5 type-meta font-semibold cursor-pointer"
                >
                  <span>{t.check.seeVerdict}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </section>
      )}

      {/* VERDICT */}
      {step === "verdict" && (
        <section className="max-w-3xl">
          <div
            className={`rounded-2xl p-6 sm:p-8 ${
              answerStats.ready &&
              auditResult.riskLevel !== "inside_ftl" &&
              auditResult.riskLevel !== "inside_buffer"
                ? "bg-[#E8F2EF]"
                : "bg-red-50"
            }`}
          >
            <div className="flex items-start gap-3">
              {answerStats.ready &&
              auditResult.riskLevel !== "inside_ftl" &&
              auditResult.riskLevel !== "inside_buffer" ? (
                <CheckCircle2 className="w-6 h-6 text-[#0D5C54] shrink-0 mt-1" aria-hidden="true" />
              ) : (
                <ShieldAlert className="w-6 h-6 text-red-700 shrink-0 mt-1" aria-hidden="true" />
              )}
              <div>
                <h1 className="type-title text-[#11161B]">
                  {answerStats.ready &&
                  auditResult.riskLevel !== "inside_ftl" &&
                  auditResult.riskLevel !== "inside_buffer"
                    ? t.check.readyTitle
                    : t.check.holdTitle}
                </h1>
                <p className="mt-2 type-body text-[#383F48]">
                  {t.check.verdictLocationPrefix} <strong>{locationLabel}</strong> ·{" "}
                  {t.check.verdictVerifiedPrefix}{" "}
                  <strong className="tabular-nums">
                    {answerStats.passed}/{questions.length}
                  </strong>
                  . {t.check.verdictWarning}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleCopySummary}
                className="btn-tactile min-h-11 inline-flex items-center gap-2 rounded-xl bg-[#11161B] hover:bg-stone-800 text-white px-5 py-2.5 type-meta font-semibold cursor-pointer"
              >
                <Copy className="w-4 h-4" aria-hidden="true" />
                <span>{copied ? t.check.copied : t.check.copySummary}</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadJson}
                className="btn-tactile min-h-11 inline-flex items-center gap-2 rounded-xl border border-[rgba(17,22,27,0.2)] bg-white hover:bg-[#F2EEE6] text-[#11161B] px-4 py-2.5 type-meta font-semibold cursor-pointer"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>{t.check.downloadReport}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setQIndex(0);
                  setStep("papers");
                }}
                className="min-h-11 px-3 py-2 type-meta font-medium text-[#474F59] hover:underline cursor-pointer"
              >
                {t.check.reviewAnswers}
              </button>
            </div>
          </div>

          <div className="mt-8">
            <h2 className="type-body font-semibold text-[#11161B] mb-3">
              {t.check.officialPortalsHeading(localizedCity.state)}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {city.portals.map((p) => (
                <a
                  key={p.label}
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl bg-white border border-[rgba(17,22,27,0.12)] p-4 hover:border-[#0D5C54] transition-colors"
                >
                  <div className="flex items-center justify-between gap-2 type-meta font-semibold text-[#11161B]">
                    <span>{p.label}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#0D5C54]" aria-hidden="true" />
                  </div>
                  <p className="mt-1.5 type-meta text-[#474F59]">{p.whatToCheck}</p>
                </a>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-start gap-2 type-meta text-[#666E78]">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{t.check.disclaimer}</span>
          </div>
        </section>
      )}
    </div>
  );
}
