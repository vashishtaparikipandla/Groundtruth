export type CityId = "hyderabad" | "bengaluru";
export type RegionId = CityId | "universal";

export interface RegionPortal {
  id: string;
  label: string;
  url: string;
  whatToCheck: string;
}

export interface CityConfig {
  id: RegionId;
  name: string;
  state: string;
  center: [number, number]; // [lon, lat]
  zoom: number;
  legalFramework: string;
  portals: RegionPortal[];
  hotspots: {
    label: string;
    note: string;
    lon: number;
    lat: number;
  }[];
}

export const CITIES: Record<RegionId, CityConfig> = {
  hyderabad: {
    id: "hyderabad",
    name: "Hyderabad",
    state: "Telangana",
    center: [78.44, 17.435],
    zoom: 11.4,
    legalFramework:
      "HMDA G.O.Ms.No.168: FTL + 30m buffer (>=10 ha lakes), 9m buffer (<10 ha lakes), 15m+ nalas/canals (enforced by HYDRAA).",
    portals: [
      {
        id: "hmda_lakes",
        label: "HMDA Lakes FTL Portal",
        url: "https://lakes.hmda.gov.in/",
        whatToCheck: "Verify Lake ID, Preliminary/Final FTL notification, and affected Survey Numbers.",
      },
      {
        id: "ts_bhu_bharati",
        label: "Telangana Bhu Bharati",
        url: "https://bhubharati.telangana.gov.in/",
        whatToCheck: "Match current Pattadar name, extent, and confirm no unupdated legacy mutation lag.",
      },
      {
        id: "ts_igrs",
        label: "IGRS Telangana (EC & 22A)",
        url: "https://registration.telangana.gov.in/",
        whatToCheck: "Pull 30-year Encumbrance Certificate and verify survey number is not in Prohibited (22A) list.",
      },
    ],
    hotspots: [
      {
        label: "Durgam Cheruvu Edge",
        note: "High-density IT corridor border near notified FTL",
        lon: 78.3879,
        lat: 17.4295,
      },
      {
        label: "Ameenpur Lake Watch",
        note: "Notified wetland boundary & historical overflow zone",
        lon: 78.3278,
        lat: 17.5236,
      },
      {
        label: "Hussain Sagar Outlet",
        note: "Central lake boundary & primary nala buffer",
        lon: 78.4748,
        lat: 17.4239,
      },
    ],
  },
  bengaluru: {
    id: "bengaluru",
    name: "Bengaluru",
    state: "Karnataka",
    center: [77.63, 12.96],
    zoom: 11.3,
    legalFramework:
      "KTCDA / BDA RMP: Tiered lake buffer (up to 30m) + Rajakaluve stormwater drain buffers (50m primary, 25m secondary, 15m tertiary).",
    portals: [
      {
        id: "ka_dishaank",
        label: "Dishaank (KSRSAC Survey App)",
        url: "https://landrecords.karnataka.gov.in/",
        whatToCheck: "Match physical GPS point to Survey/Hissa boundary (note: does NOT show civil court disputes).",
      },
      {
        id: "ka_kaveri",
        label: "Kaveri 2.0 (EC & Registration)",
        url: "https://kaveri.karnataka.gov.in/",
        whatToCheck: "Pull online EC + cross-check physically at SRO for pre-digitization & civil court decree gaps.",
      },
      {
        id: "ka_bhoomi",
        label: "Bhoomi RTC & Mojini V3 (11-E)",
        url: "https://landrecords.karnataka.gov.in/Service2/",
        whatToCheck: "Verify latest Mutation Register (MR) entry and 11-E survey sketch for sub-divided plots.",
      },
    ],
    hotspots: [
      {
        label: "Bellandur Lake Buffer",
        note: "Major wetland & primary Rajakaluve corridor",
        lon: 77.6695,
        lat: 12.9369,
      },
      {
        label: "Varthur Lake Edge",
        note: "Downstream catchment & historical shoreline",
        lon: 77.7422,
        lat: 12.9442,
      },
      {
        label: "Hebbal Lake North",
        note: "Urban lake buffer & highway drainage zone",
        lon: 77.5867,
        lat: 13.0468,
      },
    ],
  },
  universal: {
    id: "universal",
    name: "Any Indian City",
    state: "Pan-India",
    center: [78.9629, 20.5937],
    zoom: 4.5,
    legalFramework:
      "Universal 40-year EC JRC satellite mode + local Wetlands (Conservation and Management) Rules 30m/zone-of-influence check. Load a custom .geojson watershed file for local boundary math.",
    portals: [
      {
        id: "ecourts_india",
        label: "eCourts India (District Cases)",
        url: "https://services.ecourts.gov.in/ecourtindia_v6/",
        whatToCheck: "Search pending civil suits, injunction stays, and partition disputes in the local district.",
      },
      {
        id: "ngdr_india",
        label: "NGDRS (National Land Registration)",
        url: "https://ngdrs.gov.in/",
        whatToCheck: "Check state SRO portals for 30-year Encumbrance Certificate and live mutation updates.",
      },
      {
        id: "wetlands_india",
        label: "India Wetlands Portal (MoEFCC)",
        url: "https://indianwetlands.in/",
        whatToCheck: "Verify notified state wetlands, catchment rules, and municipal master plan buffers.",
      },
    ],
    hotspots: [
      {
        label: "Pallikaranai Marsh, Chennai",
        note: "Seasonal wetland & drainage basin visible in 40-yr satellite layer",
        lon: 80.2116,
        lat: 12.9367,
      },
      {
        label: "Powai Lake Edge, Mumbai",
        note: "Urban lake margin & catchment buffer inspection",
        lon: 72.905,
        lat: 19.1264,
      },
      {
        label: "Pashan Lake, Pune",
        note: "Notified catchment waterbody & blue-line flood check",
        lon: 73.7848,
        lat: 18.5326,
      },
    ],
  },
};

export interface AuditQuestion {
  id: string;
  title: string;
  whyItMatters: string;
  loopholeExposed: string;
  stateNote: Record<CityId, string>;
  severity: "critical" | "high";
}

export const ADVANCE_AUDIT_QUESTIONS: AuditQuestion[] = [
  {
    id: "live_portal_date",
    title: "Did you verify the LIVE government portal record yourself today (not broker screenshots or printed papers)?",
    whyItMatters:
      "Brokers frequently show old dated sale deeds or outdated RTC/Pahani printouts while a prior transfer or mutation is pending or already registered.",
    loopholeExposed: "Old-Paper vs. Unupdated-Portal Lag (how advance scams trap families for months).",
    stateNote: {
      hyderabad: "Check Bhu Bharati / Dharani live status with the seller present before paying even ₹10,000 token.",
      bengaluru: "Pull fresh Bhoomi RTC + Mutation Register (MR) directly by Survey/Hissa number today.",
    },
    severity: "critical",
  },
  {
    id: "thirty_year_ec",
    title: "Have you verified a continuous 30-year Encumbrance Certificate (EC) — including an offline SRO check if records are old?",
    whyItMatters:
      "A clean 5-year online EC can return 'Nil' even when an older mortgage, agreement of sale, or cross-SRO registration exists in pre-digitized books.",
    loopholeExposed: "Online EC Indexing Gaps & Double Registration across sub-registrar offices.",
    stateNote: {
      hyderabad: "Verify Form 15 / Form 16 EC on IGRS Telangana and confirm no unregistered Sada Bainama claims.",
      bengaluru: "Pair Kaveri 2.0 online EC with a physical Sub-Registrar Office (SRO) search for pre-2004 deeds.",
    },
    severity: "critical",
  },
  {
    id: "court_and_prohibited",
    title: "Have you screened for Civil Court injunctions, partition suits, and Section 22A Prohibited Property status?",
    whyItMatters:
      "Digital registration portals do not automatically sync pending civil court stays or inherited family partition disputes.",
    loopholeExposed: "Kaveri 2.0 Civil Court Decree Blind Spot & Telangana 22A Legacy Classification Errors.",
    stateNote: {
      hyderabad: "Verify Prohibited Property (22A) list on IGRS + eCourts district case search by survey number & owner name.",
      bengaluru: "Search eCourts civil registries separately—Karnataka HC flagged Kaveri 2.0 lacks automated court-decree sync.",
    },
    severity: "critical",
  },
  {
    id: "ftl_water_history",
    title: "Have you checked both the notified FTL/buffer map AND 40-year satellite surface-water history for this exact pin?",
    whyItMatters:
      "Older municipal permissions or layouts can still be demolished years later if any corner overlaps a lake's Full Tank Level (FTL) or drain buffer.",
    loopholeExposed: "Dry-Season Lakebed Filling & Bribed Municipal Permissions inside FTL/Rajakaluve zones.",
    stateNote: {
      hyderabad: "Verify on lakes.hmda.gov.in + check 30m/9m buffer under G.O.Ms.No.168 and JRC 1984–2024 water layer.",
      bengaluru: "Verify on Dishaank + check tiered lake buffer & 50m/25m/15m Rajakaluve centerlines.",
    },
    severity: "critical",
  },
  {
    id: "subdivision_sketch",
    title: "If buying a sub-divided plot from a larger survey number, is there an official surveyed subdivision sketch?",
    whyItMatters:
      "Buying an unmeasured share of a multi-acre survey number leads to boundary overlaps and inability to mutate title cleanly.",
    loopholeExposed: "Phantom Plot Numbering & Missing 11-E / HMDA Layout Approvals.",
    stateNote: {
      hyderabad: "Verify HMDA/DTCP approved layout LP number and LRS status; reject 'gram panchayat' verbal assurances.",
      bengaluru: "Demand an official 11-E sketch via Mojini V3 and BDA/BMRDA layout sanction.",
    },
    severity: "high",
  },
  {
    id: "escrow_agreement",
    title: "Are you paying the advance ONLY via traceable bank transfer against a signed Agreement of Sale with a clear title-refund clause?",
    whyItMatters:
      "Cash tokens or informal receipts against 'soon-to-be-updated' papers give scammers zero legal urgency to return your money.",
    loopholeExposed: "Informal Cash Advance Trap with No Registration Deadline or Refund Escrow.",
    stateNote: {
      hyderabad: "Never hand over cash advance; put exact survey no., EC clearance condition, and 15-day refund trigger in writing.",
      bengaluru: "Verify seller matches active Khata/RTC holder; avoid GPA-only advances without owner verification.",
    },
    severity: "high",
  },
];

export interface WatchdogFlag {
  id: string;
  city: CityId;
  lakeName: string;
  surveyRef: string;
  category: "FTL / Buffer Construction" | "Lakebed Dumping / Filling" | "Drain (Nala / Rajakaluve) Blockage";
  tier: "Tier 1: Official/Satellite Match" | "Tier 3: Steward-Corroborated (2+ Reviews)" | "Tier 3: Unverified Citizen Flag";
  observedDate: string;
  evidenceSummary: string;
  corroborations: number;
  lat: number;
  lon: number;
}

export const SAMPLE_WATCHDOG_FLAGS: WatchdogFlag[] = [
  {
    id: "WF-HYD-01",
    city: "hyderabad",
    lakeName: "Ameenpur Lake",
    surveyRef: "Ward 108 / Peripheral Buffer Check",
    category: "Lakebed Dumping / Filling",
    tier: "Tier 1: Official/Satellite Match",
    observedDate: "2026-11-18",
    evidenceSummary: "Historical JRC water occurrence shows seasonal inundation along north-eastern margin where fresh earth-filling is visible.",
    corroborations: 4,
    lat: 17.5236,
    lon: 78.3278,
  },
  {
    id: "WF-HYD-02",
    city: "hyderabad",
    lakeName: "Durgam Cheruvu",
    surveyRef: "Ward 104 Kondapur Edge",
    category: "FTL / Buffer Construction",
    tier: "Tier 3: Steward-Corroborated (2+ Reviews)",
    observedDate: "2026-11-29",
    evidenceSummary: "Geotagged boundary photos cross-checked by 2 RWA stewards against HMDA FTL notification perimeter.",
    corroborations: 2,
    lat: 17.4295,
    lon: 78.3879,
  },
  {
    id: "WF-BLR-01",
    city: "bengaluru",
    lakeName: "Bellandur Lake",
    surveyRef: "Primary Rajakaluve Inflow Zone",
    category: "Drain (Nala / Rajakaluve) Blockage",
    tier: "Tier 1: Official/Satellite Match",
    observedDate: "2026-12-01",
    evidenceSummary: "Inflow drain corridor narrows within 50m primary Rajakaluve centerline; visible on satellite & citizen geotags.",
    corroborations: 5,
    lat: 12.9369,
    lon: 77.6695,
  },
  {
    id: "WF-BLR-02",
    city: "bengaluru",
    lakeName: "Varthur Lake",
    surveyRef: "Varthur East Shoreline",
    category: "FTL / Buffer Construction",
    tier: "Tier 3: Unverified Citizen Flag",
    observedDate: "2026-12-06",
    evidenceSummary: "Single geotagged photo submitted; awaiting 2nd independent steward verification against KTCDA buffer.",
    corroborations: 1,
    lat: 12.9442,
    lon: 77.7422,
  },
];
