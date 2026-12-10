"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import * as maplibregl from "maplibre-gl";
import { Check, Eye, MapPin, RotateCcw, Shield, Users } from "lucide-react";
import { CITIES, CityId, SAMPLE_WATCHDOG_FLAGS, WatchdogFlag } from "@/data/auditRules";
import { LAKES_COLLECTION, runSpatialAudit } from "@/lib/spatialAudit";
import { useLanguage } from "@/components/LanguageContext";

interface WatchdogProtocolProps {
  cityId: CityId;
  onChangeCity: (city: CityId) => void;
  flags: WatchdogFlag[];
  confirmedIds: Record<string, boolean>;
  hasCustomState: boolean;
  onAddFlag: (flag: WatchdogFlag) => void;
  onConfirmFlag: (id: string) => void;
  onResetReports: () => void;
}

export default function WatchdogProtocol({
  cityId,
  onChangeCity,
  flags,
  confirmedIds,
  hasCustomState,
  onAddFlag,
  onConfirmFlag,
  onResetReports,
}: WatchdogProtocolProps) {
  const city = CITIES[cityId];
  const { t } = useLanguage();

  const cityLakes = useMemo(
    () =>
      LAKES_COLLECTION.features.filter(
        (f) => f.properties.city.toLowerCase() === cityId.toLowerCase()
      ),
    [cityId]
  );

  const defaultPin = useMemo(
    () => ({ lat: city.hotspots[0].lat, lon: city.hotspots[0].lon }),
    [city]
  );

  const [pin, setPin] = useState<{ lat: number; lon: number }>(defaultPin);
  const [selectedLakeId, setSelectedLakeId] = useState<string>("");
  const [lakeName, setLakeName] = useState("");
  const [surveyRef, setSurveyRef] = useState("");
  const [category, setCategory] = useState<WatchdogFlag["category"]>("FTL / Buffer Construction");
  const [evidenceSummary, setEvidenceSummary] = useState("");
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markerRef = useRef<maplibregl.Marker | null>(null);

  const cityFlags = flags.filter((f) => f.city === cityId);

  const updateSpotFromMap = (lon: number, lat: number) => {
    setPin({ lat, lon });
    const audit = runSpatialAudit(lon, lat);
    if (audit.nearestLake && audit.riskLevel !== "outside_mapped") {
      setLakeName((prev) => (prev.trim() ? prev : audit.nearestLake!.name));
    }
  };

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
    maplibregl.setWorkerUrl(`${basePath}/maplibre-gl-worker.mjs`);

    const map = new maplibregl.Map({
      container: mapContainerRef.current,
      style: {
        version: 8,
        sources: {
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
            tiles: ["https://storage.googleapis.com/water-world/tiles2024/occurrence/{z}/{x}/{y}.png"],
            tileSize: 256,
            attribution: "&copy; EC JRC Water",
          },
        },
        layers: [
          { id: "esri-sat", type: "raster", source: "esri-satellite" },
          {
            id: "jrc-water",
            type: "raster",
            source: "jrc-surface-water",
            paint: { "raster-opacity": 0.5 },
          },
        ],
      },
      center: [defaultPin.lon, defaultPin.lat],
      zoom: 13.5,
      attributionControl: false,
    });

    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right");

    map.on("load", () => {
      map.addSource("watch-lakes", {
        type: "geojson",
        data: LAKES_COLLECTION,
      });
      map.addLayer({
        id: "watch-lakes-fill",
        type: "fill",
        source: "watch-lakes",
        paint: { "fill-color": "#0EA5E9", "fill-opacity": 0.2 },
      });
      map.addLayer({
        id: "watch-lakes-outline",
        type: "line",
        source: "watch-lakes",
        paint: { "line-color": "#38BDF8", "line-width": 2 },
      });
    });

    const marker = new maplibregl.Marker({ color: "#DC2626", draggable: true })
      .setLngLat([defaultPin.lon, defaultPin.lat])
      .addTo(map);

    marker.on("dragend", () => {
      const pos = marker.getLngLat();
      updateSpotFromMap(pos.lng, pos.lat);
    });

    map.on("click", (ev) => {
      marker.setLngLat([ev.lngLat.lng, ev.lngLat.lat]);
      updateSpotFromMap(ev.lngLat.lng, ev.lngLat.lat);
    });

    mapRef.current = map;
    markerRef.current = marker;

    return () => {
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
    };
  }, [defaultPin.lat, defaultPin.lon]);

  const handleSelectLakePreset = (id: string) => {
    setSelectedLakeId(id);
    const match = cityLakes.find((l) => l.properties.id === id);
    if (!match) return;
    const nextPin = { lat: match.properties.lat, lon: match.properties.lon };
    setPin(nextPin);
    setLakeName(match.properties.name);
    if (markerRef.current) {
      markerRef.current.setLngLat([nextPin.lon, nextPin.lat]);
    }
    if (mapRef.current) {
      mapRef.current.flyTo({ center: [nextPin.lon, nextPin.lat], zoom: 14, duration: 700 });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lakeName.trim() || !evidenceSummary.trim()) return;
    const next: WatchdogFlag = {
      id: `WF-${cityId.toUpperCase()}-${Date.now().toString().slice(-4)}`,
      city: cityId,
      lakeName: lakeName.trim(),
      surveyRef: surveyRef.trim() || "Public Waterbody Perimeter",
      category,
      tier: "Tier 3: Unverified Citizen Flag",
      observedDate: new Date().toISOString().slice(0, 10),
      evidenceSummary: evidenceSummary.trim(),
      corroborations: 1,
      lat: Number(pin.lat.toFixed(5)),
      lon: Number(pin.lon.toFixed(5)),
    };
    onAddFlag(next);
    setLakeName("");
    setSurveyRef("");
    setEvidenceSummary("");
    setSelectedLakeId("");
    setSubmittedNotice(true);
  };

  const getLocalizedStatus = (tier: WatchdogFlag["tier"]) => {
    if (tier.includes("Tier 1")) return t.watch.statusSatellite;
    if (tier.includes("Corroborated")) return t.watch.statusConfirmed;
    return t.watch.statusNeedsCheck;
  };

  return (
    <div className="space-y-12">
      {/* PRIMARY CENTERPIECE: Report Form with Live Map Pin + Secondary Community List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 bg-white border border-[rgba(17,22,27,0.14)] rounded-2xl p-6 sm:p-7 shadow-xs">
          <h2 className="type-title text-[#11161B]">{t.watch.formTitle}</h2>
          <p className="type-meta text-[#474F59] mt-2 mb-5">{t.watch.formSub}</p>

          {/* Interactive Map Picker */}
          <div className="mb-5 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="type-meta font-semibold text-[#11161B]">{t.watch.mapPickerLabel}</span>
              <select
                aria-label={t.watch.lakePresetPlaceholder}
                value={selectedLakeId}
                onChange={(e) => handleSelectLakePreset(e.target.value)}
                className="min-h-9 rounded-lg border border-[rgba(17,22,27,0.2)] bg-[#FAF8F4] px-2.5 py-1 type-meta text-[#11161B]"
              >
                <option value="">{t.watch.lakePresetPlaceholder}</option>
                {cityLakes.map((lake) => (
                  <option key={lake.properties.id} value={lake.properties.id}>
                    {lake.properties.name}
                  </option>
                ))}
              </select>
            </div>

            <div
              ref={mapContainerRef}
              className="h-52 sm:h-60 w-full rounded-xl overflow-hidden border border-[rgba(17,22,27,0.14)] bg-stone-200"
            />

            <p className="type-meta text-[#474F59] flex items-center gap-1.5 font-mono">
              <MapPin className="w-3.5 h-3.5 text-red-600 shrink-0" aria-hidden="true" />
              <span>
                {t.watch.pinnedSpotLabel} {pin.lat.toFixed(5)}, {pin.lon.toFixed(5)}
              </span>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label htmlFor="watch-lake" className="block type-meta font-semibold text-[#11161B] mb-1.5">
                {t.watch.lakeLabel}
              </label>
              <input
                id="watch-lake"
                type="text"
                required
                value={lakeName}
                onChange={(e) => setLakeName(e.target.value)}
                placeholder={t.watch.lakePlaceholder}
                className="w-full min-h-11 rounded-xl border border-[rgba(17,22,27,0.2)] bg-[#FAF8F4] px-3.5 py-2.5 type-body"
              />
            </div>

            <div>
              <label htmlFor="watch-area" className="block type-meta font-semibold text-[#11161B] mb-1.5">
                {t.watch.areaLabel}
              </label>
              <input
                id="watch-area"
                type="text"
                value={surveyRef}
                onChange={(e) => setSurveyRef(e.target.value)}
                placeholder={t.watch.areaPlaceholder}
                className="w-full min-h-11 rounded-xl border border-[rgba(17,22,27,0.2)] bg-[#FAF8F4] px-3.5 py-2.5 type-body"
              />
            </div>

            <div>
              <label htmlFor="watch-cat" className="block type-meta font-semibold text-[#11161B] mb-1.5">
                {t.watch.categoryLabel}
              </label>
              <select
                id="watch-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value as WatchdogFlag["category"])}
                className="w-full min-h-11 rounded-xl border border-[rgba(17,22,27,0.2)] px-3.5 py-2.5 type-body bg-[#FAF8F4]"
              >
                <option value="FTL / Buffer Construction">{t.watch.cat1}</option>
                <option value="Lakebed Dumping / Filling">{t.watch.cat2}</option>
                <option value="Drain (Nala / Rajakaluve) Blockage">{t.watch.cat3}</option>
              </select>
            </div>

            <div>
              <label htmlFor="watch-note" className="block type-meta font-semibold text-[#11161B] mb-1.5">
                {t.watch.noteLabel}
              </label>
              <textarea
                id="watch-note"
                required
                rows={3}
                value={evidenceSummary}
                onChange={(e) => setEvidenceSummary(e.target.value)}
                placeholder={t.watch.notePlaceholder}
                className="w-full rounded-xl border border-[rgba(17,22,27,0.2)] bg-[#FAF8F4] px-3.5 py-2.5 type-body"
              />
            </div>

            <button
              type="submit"
              className="btn-tactile min-h-12 rounded-xl bg-[#0D5C54] hover:bg-[#09453E] text-white py-3 type-body font-semibold cursor-pointer"
            >
              {t.watch.submitBtn}
            </button>

            {submittedNotice && (
              <p
                role="status"
                className="type-meta text-[#0D5C54] bg-[#E7F0EE] rounded-xl p-3"
              >
                {t.watch.submitFeedback}
              </p>
            )}
          </form>
        </div>

        {/* SECONDARY COLUMN: Recent Reports with CONTEXTUAL City Switcher */}
        <div className="lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
            <h2 className="type-title text-[#11161B]">
              {t.watch.recentHeading(t.cities[cityId].name)}
            </h2>

            <div className="inline-flex rounded-lg border border-[rgba(17,22,27,0.16)] bg-white p-0.5 type-meta">
              {(["hyderabad", "bengaluru"] as CityId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => onChangeCity(id)}
                  className={`px-3 py-1 rounded-md font-semibold cursor-pointer ${
                    cityId === id ? "bg-[#11161B] text-white" : "text-[#474F59]"
                  }`}
                >
                  {t.cities[id].name}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <p className="type-meta text-[#474F59]">{t.watch.recentSub}</p>
            {hasCustomState && (
              <button
                type="button"
                onClick={onResetReports}
                className="inline-flex items-center gap-1 type-meta text-[#474F59] hover:text-[#11161B] underline cursor-pointer shrink-0"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                <span>{t.watch.resetReportsBtn}</span>
              </button>
            )}
          </div>

          <div className="flex flex-col gap-3.5">
            {cityFlags.map((f) => {
              const statusLabel = getLocalizedStatus(f.tier);
              const isConfirmed = Boolean(confirmedIds[f.id]);
              return (
                <div
                  key={f.id}
                  className="border border-[rgba(17,22,27,0.1)] rounded-xl p-4 bg-white"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="type-body font-semibold text-[#11161B]">
                      {f.lakeName} · <span className="text-[#666E78] font-normal">{f.surveyRef}</span>
                    </span>
                    <span
                      className={`type-meta font-semibold px-2.5 py-0.5 rounded-md ${
                        f.tier.includes("Tier 1")
                          ? "bg-[#E7F0EE] text-[#0D5C54]"
                          : f.tier.includes("Corroborated")
                          ? "bg-blue-100 text-blue-900"
                          : "bg-amber-100 text-amber-900"
                      }`}
                    >
                      {statusLabel}
                    </span>
                  </div>
                  <p className="type-meta text-[#474F59] mt-2">
                    {t.watch.sampleSummaries[f.id] ?? f.evidenceSummary}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 type-meta text-[#666E78]">
                    <span className="tabular-nums">
                      {f.observedDate} · {t.watch.localChecksCount(f.corroborations)} ·{" "}
                      {f.lat.toFixed(4)}, {f.lon.toFixed(4)}
                    </span>
                    <button
                      type="button"
                      disabled={isConfirmed}
                      onClick={() => onConfirmFlag(f.id)}
                      className="btn-tactile inline-flex items-center gap-1.5 font-semibold text-[#0D5C54] hover:underline disabled:text-[#666E78] disabled:no-underline cursor-pointer py-1"
                    >
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{isConfirmed ? t.watch.confirmedThanks : t.watch.confirmBtn}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* VISUALLY SEPARATE SAFEGUARD BAND */}
      <section className="rounded-2xl bg-[#F2EEE6] p-6 sm:p-8">
        <h2 className="type-title text-[#11161B] mb-5">{t.watch.rulesHeading}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <div className="flex items-center gap-2 text-[#0D5C54] font-semibold type-body mb-1.5">
              <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.watch.rule1Title}</span>
            </div>
            <p className="type-meta text-[#474F59]">{t.watch.rule1Desc}</p>
          </div>

          <div>
            <div className="flex items-center gap-2 text-amber-800 font-semibold type-body mb-1.5">
              <Shield className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.watch.rule2Title}</span>
            </div>
            <p className="type-meta text-[#474F59]">{t.watch.rule2Desc}</p>
          </div>

          <div>
            <div className="flex items-center gap-2 text-[#11161B] font-semibold type-body mb-1.5">
              <Users className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.watch.rule3Title}</span>
            </div>
            <p className="type-meta text-[#474F59]">{t.watch.rule3Desc}</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export { SAMPLE_WATCHDOG_FLAGS };
