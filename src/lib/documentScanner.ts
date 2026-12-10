export interface ScanFinding {
  id: string;
  severity: "critical" | "warning" | "info";
  title: string;
  detail: string;
}

export interface DocumentScanResult {
  wordCount: number;
  yearsFound: number[];
  latestYear: number | null;
  earliestYear: number | null;
  spanYears: number | null;
  findings: ScanFinding[];
  riskSummary: "high" | "caution" | "clean";
}

interface KeywordRule {
  id: string;
  severity: "critical" | "warning";
  pattern: RegExp;
  title: string;
  detail: string;
}

const KEYWORD_RULES: KeywordRule[] = [
  {
    id: "prohibited_22a",
    severity: "critical",
    pattern: /\b(22\s*-?\s*a|prohibited|assigned\s+land|inam|endowment|waqf|govt\.?\s+land)\b/i,
    title: "Possible Prohibited / Restricted Land Classification",
    detail:
      "Mentions 22A, Prohibited, Assigned, Inam, Endowment, Waqf, or Government land — confirm clear alienable title before paying any advance.",
  },
  {
    id: "court_dispute",
    severity: "critical",
    pattern: /\b(injunction|stay\s+order|partition\s+suit|civil\s+court|ecourts|o\.?\s*s\.?\s*no|attachment|litigation)\b/i,
    title: "Court Dispute / Stay Indicator",
    detail:
      "References a civil court suit, stay order, partition claim, or O.S. number — verify live eCourts status independently.",
  },
  {
    id: "water_buffer",
    severity: "critical",
    pattern: /\b(ftl|full\s+tank|buffer\s+zone|shikam|nala|rajakaluve|lakebed|lake\s+bed|wetland)\b/i,
    title: "Lake / Drain Buffer Reference",
    detail:
      "Mentions FTL, buffer zone, nala, or Rajakaluve — match the survey number against official lake sketches and 40-year satellite water.",
  },
  {
    id: "informal_transfer",
    severity: "warning",
    pattern: /\b(sada\s+bainama|unregistered|gpa|power\s+of\s+attorney|gram\s+panchayat|unapproved\s+layout)\b/i,
    title: "Indirect / Unsanctioned Transfer Marker",
    detail:
      "Mentions GPA, Sada Bainama, gram panchayat, or unapproved layout — confirm direct owner signature and DTCP/HMDA/BDA/RERA sanction.",
  },
  {
    id: "nil_ec",
    severity: "warning",
    pattern: /\b(nil\s+encumbrance|no\s+encumbrance|encumbrance\s*:\s*nil)\b/i,
    title: "'Nil' Encumbrance Claim Detected",
    detail:
      "Check the exact start date of the EC search; older pre-digitization mortgages or prior agreements often sit outside short online search windows.",
  },
];

/**
 * Runs 100% client-side deterministic lexical & date-span checks on pasted
 * Encumbrance Certificate or Sale Deed text. Zero data leaves the browser.
 */
export function scanDocumentTextLocally(rawText: string, currentYear = 2026): DocumentScanResult {
  const cleaned = rawText.trim();
  const words = cleaned ? cleaned.split(/\s+/).length : 0;

  if (!cleaned) {
    return {
      wordCount: 0,
      yearsFound: [],
      latestYear: null,
      earliestYear: null,
      spanYears: null,
      findings: [],
      riskSummary: "clean",
    };
  }

  const yearMatches = cleaned.match(/\b(19[5-9]\d|20[0-2]\d)\b/g) ?? [];
  const yearsFound = Array.from(new Set(yearMatches.map((y) => Number.parseInt(y, 10)))).sort(
    (a, b) => a - b
  );
  const earliestYear = yearsFound.length > 0 ? yearsFound[0] : null;
  const latestYear = yearsFound.length > 0 ? yearsFound[yearsFound.length - 1] : null;
  const spanYears =
    earliestYear !== null && latestYear !== null ? latestYear - earliestYear : null;

  const findings: ScanFinding[] = [];

  if (latestYear !== null && currentYear - latestYear >= 2) {
    findings.push({
      id: "outdated_date",
      severity: "critical",
      title: `Oldest/Latest Date Ends in ${latestYear}`,
      detail: `No date newer than ${latestYear} was found in this paper text. Do not rely on older printouts without checking the LIVE state portal today.`,
    });
  }

  if (spanYears !== null && spanYears > 0 && spanYears < 25) {
    findings.push({
      id: "short_ec_window",
      severity: "warning",
      title: `Short ${spanYears}-Year Date Window (${earliestYear}–${latestYear})`,
      detail:
        "A continuous 30-year EC + pre-digitized SRO search is needed; short windows frequently miss older mortgages or double registrations.",
    });
  }

  for (const rule of KEYWORD_RULES) {
    if (rule.pattern.test(cleaned)) {
      findings.push({
        id: rule.id,
        severity: rule.severity,
        title: rule.title,
        detail: rule.detail,
      });
    }
  }

  const hasCritical = findings.some((f) => f.severity === "critical");
  const hasWarning = findings.some((f) => f.severity === "warning");

  return {
    wordCount: words,
    yearsFound,
    latestYear,
    earliestYear,
    spanYears,
    findings,
    riskSummary: hasCritical ? "high" : hasWarning ? "caution" : "clean",
  };
}

export const SAMPLE_RISKY_EC_TEXT = `ENCUMBRANCE CERTIFICATE (ONLINE SEARCH)
Search Period: 01-Jan-2019 to 15-Mar-2022
Survey No: 114/Part · Encumbrance: NIL
Remarks: Unregistered GPA agreement referenced in 2016; check 22A list & adjacent nala FTL buffer.`;
