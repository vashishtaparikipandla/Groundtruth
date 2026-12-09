"use client";

import React, { useId, useState } from "react";
import { HelpCircle } from "lucide-react";

interface TermTooltipProps {
  term: string;
  explanation: string;
  light?: boolean;
}

/**
 * Accessible hover + tap + keyboard tooltip explaining technical or legal terms in one plain sentence.
 */
export default function TermTooltip({ term, explanation, light = false }: TermTooltipProps) {
  const [open, setOpen] = useState(false);
  const tipId = useId();

  return (
    <span
      className="relative inline-flex items-center align-baseline"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-describedby={open ? tipId : undefined}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        onBlur={() => setOpen(false)}
        className={`inline-flex items-center gap-1 border-b border-dotted cursor-help font-medium ${
          light
            ? "border-white/60 text-white"
            : "border-[#0D5C54] text-[#0D5C54]"
        }`}
      >
        <span>{term}</span>
        <HelpCircle className="w-3.5 h-3.5 shrink-0 opacity-80" aria-hidden="true" />
      </button>

      {open && (
        <span
          id={tipId}
          role="tooltip"
          className="absolute left-0 bottom-full mb-2 z-50 w-64 rounded-xl bg-[#11161B] text-[#FAF8F4] p-3 type-meta shadow-lg leading-snug pointer-events-none"
        >
          {explanation}
        </span>
      )}
    </span>
  );
}
