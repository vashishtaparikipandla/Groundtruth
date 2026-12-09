"use client";

import React, { useState } from "react";
import { Check, Eye, Shield, Users } from "lucide-react";
import { CITIES, CityId, SAMPLE_WATCHDOG_FLAGS, WatchdogFlag } from "@/data/auditRules";
import { useLanguage } from "@/components/LanguageContext";

interface WatchdogProtocolProps {
  cityId: CityId;
  onChangeCity: (city: CityId) => void;
  flags: WatchdogFlag[];
  onAddFlag: (flag: WatchdogFlag) => void;
  onConfirmFlag: (id: string) => void;
}

export default function WatchdogProtocol({
  cityId,
  onChangeCity,
  flags,
  onAddFlag,
  onConfirmFlag,
}: WatchdogProtocolProps) {
  const city = CITIES[cityId];
  const { t } = useLanguage();
  const [lakeName, setLakeName] = useState("");
  const [surveyRef, setSurveyRef] = useState("");
  const [category, setCategory] = useState<WatchdogFlag["category"]>("FTL / Buffer Construction");
  const [evidenceSummary, setEvidenceSummary] = useState("");
  const [submittedNotice, setSubmittedNotice] = useState(false);
  const [confirmedIds, setConfirmedIds] = useState<Record<string, boolean>>({});

  const cityFlags = flags.filter((f) => f.city === cityId);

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
      lat: city.center[1],
      lon: city.center[0],
    };
    onAddFlag(next);
    setLakeName("");
    setSurveyRef("");
    setEvidenceSummary("");
    setSubmittedNotice(true);
  };

  const handleConfirm = (id: string) => {
    if (confirmedIds[id]) return;
    setConfirmedIds((prev) => ({ ...prev, [id]: true }));
    onConfirmFlag(id);
  };

  const getLocalizedStatus = (tier: WatchdogFlag["tier"]) => {
    if (tier.includes("Tier 1")) return t.watch.statusSatellite;
    if (tier.includes("Corroborated")) return t.watch.statusConfirmed;
    return t.watch.statusNeedsCheck;
  };

  return (
    <div className="space-y-12">
      {/* PRIMARY CENTERPIECE: Report Form + Secondary Community List beside it */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* CENTERPIECE (Primary Focus): Report Form */}
        <div className="lg:col-span-6 bg-white border border-[rgba(17,22,27,0.14)] rounded-2xl p-6 sm:p-7 shadow-xs">
          <h2 className="type-title text-[#11161B]">{t.watch.formTitle}</h2>
          <p className="type-meta text-[#474F59] mt-2 mb-5">{t.watch.formSub}</p>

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

            {/* Contextual City Filter right where the list changes */}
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

          <p className="type-meta text-[#474F59] mb-5">{t.watch.recentSub}</p>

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
                  <p className="type-meta text-[#474F59] mt-2">{f.evidenceSummary}</p>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 type-meta text-[#666E78]">
                    <span className="tabular-nums">
                      {f.observedDate} · {t.watch.localChecksCount(f.corroborations)}
                    </span>
                    <button
                      type="button"
                      disabled={isConfirmed}
                      onClick={() => handleConfirm(f.id)}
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

      {/* VISUALLY SEPARATE SAFEGUARD BAND (Distinct surface from report workflow) */}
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
