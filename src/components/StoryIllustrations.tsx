import React from "react";

/**
 * Four purely narrative SVG scenes illustrating the father's real Rs 1 lakh story (not product features).
 */
export function StoryIllustration({ step }: { step: 1 | 2 | 3 | 4 }) {
  if (step === 1) {
    // Father visits plot venture, trusts seller's folder, pays Rs 1L advance
    return (
      <svg
        viewBox="0 0 240 130"
        className="w-full h-32"
        role="img"
        aria-label="Father inspecting a plot layout and paying ₹1,00,000 advance"
      >
        <rect x="0" y="0" width="240" height="130" rx="10" fill="#FAF8F4" />
        {/* Horizon & plot flags */}
        <line x1="20" y1="98" x2="220" y2="98" stroke="#11161B" strokeWidth="1.5" />
        <line x1="48" y1="62" x2="48" y2="98" stroke="#0D5C54" strokeWidth="1.75" />
        <polygon points="48,62 66,68 48,74" fill="#0D5C54" />
        <line x1="112" y1="68" x2="112" y2="98" stroke="#0D5C54" strokeWidth="1.75" />
        <polygon points="112,68 128,73 112,78" fill="#0D5C54" />
        {/* Token advance slip */}
        <rect x="142" y="34" width="70" height="48" rx="6" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.75" />
        <text x="177" y="64" textAnchor="middle" fill="#92400E" fontSize="15" fontWeight="700" fontFamily="sans-serif">
          ₹1,00,000
        </text>
      </svg>
    );
  }

  if (step === 2) {
    // 3 months of chasing registration date on phone/calendar
    return (
      <svg
        viewBox="0 0 240 130"
        className="w-full h-32"
        role="img"
        aria-label="Three months passing while chasing registration dates"
      >
        <rect x="0" y="0" width="240" height="130" rx="10" fill="#FAF8F4" />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${24 + i * 68}, 30)`}>
            <rect x="0" y="0" width="54" height="68" rx="6" fill="#FFFFFF" stroke="#11161B" strokeWidth="1.5" />
            <line x1="0" y1="18" x2="54" y2="18" stroke="#11161B" strokeWidth="1.5" />
            <text x="27" y="13" textAnchor="middle" fill="#11161B" fontSize="8.5" fontWeight="700" fontFamily="sans-serif">
              MONTH {i + 1}
            </text>
            <circle cx="27" cy="44" r="10" fill="#F2EEE6" stroke="#B45309" strokeWidth="1.5" />
            <path d="M27 39 V44 L31 46" fill="none" stroke="#B45309" strokeWidth="1.5" strokeLinecap="round" />
          </g>
        ))}
      </svg>
    );
  }

  if (step === 3) {
    // Old printed papers vs unupdated portal, seller refuses refund
    return (
      <svg
        viewBox="0 0 240 130"
        className="w-full h-32"
        role="img"
        aria-label="Old printed documents mismatching an unupdated land portal"
      >
        <rect x="0" y="0" width="240" height="130" rx="10" fill="#FAF8F4" />
        <rect x="26" y="28" width="76" height="76" rx="6" fill="#FFFFFF" stroke="#11161B" strokeWidth="1.6" />
        <line x1="38" y1="45" x2="90" y2="45" stroke="#11161B" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="38" y1="57" x2="78" y2="57" stroke="#666E78" strokeWidth="1.5" strokeLinecap="round" />
        <rect x="38" y="72" width="48" height="20" rx="4" fill="#FEE2E2" stroke="#B91C1C" strokeWidth="1.4" />
        <text x="62" y="85" textAnchor="middle" fill="#B91C1C" fontSize="9" fontWeight="700" fontFamily="sans-serif">
          OLD DEED
        </text>
        <circle cx="120" cy="66" r="11" fill="#FEE2E2" stroke="#B91C1C" strokeWidth="1.6" />
        <path d="M116 62 L124 70 M124 62 L116 70" stroke="#B91C1C" strokeWidth="1.6" strokeLinecap="round" />
        <rect x="138" y="28" width="76" height="76" rx="6" fill="#FFFFFF" stroke="#11161B" strokeWidth="1.6" />
        <line x1="138" y1="44" x2="214" y2="44" stroke="#11161B" strokeWidth="1.4" />
        <text x="176" y="74" textAnchor="middle" fill="#B45309" fontSize="9.5" fontWeight="700" fontFamily="sans-serif">
          PORTAL BLANK
        </text>
      </svg>
    );
  }

  // Learning: Truth existed across scattered maps & registries, just hidden from ordinary families
  return (
    <svg
      viewBox="0 0 240 130"
      className="w-full h-32"
      role="img"
      aria-label="Scattered public records unified into one clear check for families"
    >
      <rect x="0" y="0" width="240" height="130" rx="10" fill="#FAF8F4" />
      <rect x="24" y="26" width="54" height="32" rx="5" fill="#FFFFFF" stroke="#666E78" strokeWidth="1.4" />
      <rect x="24" y="72" width="54" height="32" rx="5" fill="#FFFFFF" stroke="#666E78" strokeWidth="1.4" />
      <path d="M78 42 C104 42, 108 65, 134 65" fill="none" stroke="#0D5C54" strokeWidth="1.75" />
      <path d="M78 88 C104 88, 108 65, 134 65" fill="none" stroke="#0D5C54" strokeWidth="1.75" />
      <rect x="134" y="34" width="80" height="62" rx="8" fill="#E7F0EE" stroke="#0D5C54" strokeWidth="1.75" />
      <path d="M160 65 L169 74 L188 54" fill="none" stroke="#0D5C54" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
