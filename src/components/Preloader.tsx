"use client";

import React, { useEffect, useState } from "react";

/**
 * Brief 680ms first-visit preloader ("you only get one first second"), gated to once per session.
 */
export default function Preloader() {
  const [visible, setVisible] = useState(false);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const seen = window.sessionStorage.getItem("gt_preloader_seen");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduced) return;

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setVisible(true);
    window.sessionStorage.setItem("gt_preloader_seen", "1");

    const t1 = window.setTimeout(() => setFading(true), 580);
    const t2 = window.setTimeout(() => setVisible(false), 860);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 bg-[#11161B] text-[#FAF8F4] flex flex-col items-center justify-center px-6 transition-opacity duration-300 ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <p className="type-title tracking-tight text-[#FAF8F4]">GroundTruth</p>
      <div className="mt-4 w-44 h-0.5 bg-white/15 overflow-hidden rounded-full">
        <div className="h-full bg-[#38B2A3] waterline-fill" />
      </div>
    </div>
  );
}
