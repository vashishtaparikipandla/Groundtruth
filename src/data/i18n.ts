import { RegionId } from "@/data/auditRules";

export type LangCode = "en" | "te" | "kn" | "hi";

export const LANGUAGES: { code: LangCode; label: string; native: string }[] = [
  { code: "en", label: "English", native: "English" },
  { code: "te", label: "Telugu", native: "తెలుగు" },
  { code: "kn", label: "Kannada", native: "ಕನ್ನಡ" },
  { code: "hi", label: "Hindi", native: "हिन्दी" },
];

export interface LocalizedQuestion {
  id: string;
  title: string;
  whyItMatters: string;
  loopholeExposed: string;
  stateNote: Record<RegionId, string>;
}

export interface CopyBundle {
  brand: string;
  nav: {
    howItWorks: string;
    realTraps: string;
    protectLakes: string;
    cta: string;
  };
  terms: {
    ftlLabel: string;
    ftlTip: string;
    bufferLabel: string;
    bufferTip: string;
    ecLabel: string;
    ecTip: string;
    rajakaluveLabel: string;
    rajakaluveTip: string;
    kmlLabel: string;
    kmlTip: string;
    geojsonLabel: string;
    geojsonTip: string;
  };
  cities: Record<RegionId, { name: string; state: string }>;
  home: {
    scenes: {
      id: string;
      tabLabel: string;
      caption: string;
    }[];
    headline: string;
    subhead: string;
    primaryCta: string;
    secondaryCta: string;
    pledge: string;
    visualStoryHeading: string;
    visualStorySub: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    step4Title: string;
    step4Desc: string;
    pathsHeading: string;
    pathBuyTitle: string;
    pathBuyDesc: string;
    pathBuyCta: string;
    pathOwnerTitle: string;
    pathOwnerDesc: string;
    pathOwnerCta: string;
    pathWatchTitle: string;
    pathWatchDesc: string;
    pathWatchCta: string;
    casesHeading: string;
    casesSub: string;
    case1Title: string;
    case1Body: string;
    case1Cta: string;
    case2Title: string;
    case2Body: string;
    case2Cta: string;
    case3Title: string;
    case3Body: string;
    case3Cta: string;
    commonsHeading: string;
    commonsBody: string;
    footerLeft: string;
    footerRight: string;
  };
  check: {
    step1Label: string;
    step2Label: string;
    step3Label: string;
    step1Title: string;
    step1Hint: string;
    cityContextLabel: string;
    searchPlaceholder: string;
    searchBtn: string;
    searching: string;
    previewLabel: string;
    exampleCardsTitle: string;
    step2Title: string;
    checkingPrefix: string;
    tapPinHint: string;
    backToLocation: string;
    nearestLakeLabel: string;
    distanceLabel: string;
    nextToPapers: string;
    verifyPortalPrefix: string;
    waterToggle: string;
    satToggle: string;
    streetToggle: string;
    legendLake: string;
    legendBuffer: string;
    legendWater: string;
    riskHeadlines: {
      inside_ftl: string;
      inside_buffer: string;
      watch_zone: string;
      outside_mapped: string;
    };
    riskBodies: {
      inside_ftl: (lake: string) => string;
      inside_buffer: (lake: string, dist: number, buf: number) => string;
      watch_zone: (lake: string, dist: number) => string;
      outside_mapped: (lake: string, dist: number, count: number) => string;
    };
    step3Title: string;
    step3Sub: string;
    checkCounter: (curr: number, total: number, state: string) => string;
    backToMap: string;
    stateActionLabel: (state: string) => string;
    yesVerified: string;
    noFlag: string;
    notYet: string;
    prevQ: string;
    nextQ: string;
    seeVerdict: string;
    holdTitle: string;
    readyTitle: string;
    verdictLocationPrefix: string;
    verdictVerifiedPrefix: string;
    verdictWarning: string;
    copySummary: string;
    copied: string;
    downloadReport: string;
    downloadKml: string;
    reviewAnswers: string;
    officialPortalsHeading: (state: string) => string;
    portalWhatToCheck: Record<string, string>;
    disclaimer: string;
    methodologyLink: string;
    plainMeaningPrefix: string;
    universalRiskHeadline: string;
    universalRiskBody: (count: number) => string;
    loadGeoJsonBtn: string;
    customLayersLoaded: (n: number) => string;
    clearGeoJsonBtn: string;
    flaggedWord: string;
    pendingWord: string;
    scanner: {
      toggleLabel: string;
      hint: string;
      placeholder: string;
      loadSampleBtn: string;
      uploadFileBtn: string;
      clearBtn: string;
      cleanMsg: string;
      yearsSpanPrefix: string;
    };
    questions: LocalizedQuestion[];
  };
  watch: {
    title: string;
    subtitle: string;
    formTitle: string;
    formSub: string;
    lakeLabel: string;
    lakePlaceholder: string;
    areaLabel: string;
    areaPlaceholder: string;
    categoryLabel: string;
    cat1: string;
    cat2: string;
    cat3: string;
    noteLabel: string;
    notePlaceholder: string;
    submitBtn: string;
    submitFeedback: string;
    recentHeading: (city: string) => string;
    recentSub: string;
    confirmBtn: string;
    confirmedThanks: string;
    statusSatellite: string;
    statusConfirmed: string;
    statusNeedsCheck: string;
    localChecksCount: (n: number) => string;
    rulesHeading: string;
    rule1Title: string;
    rule1Desc: string;
    rule2Title: string;
    rule2Desc: string;
    rule3Title: string;
    rule3Desc: string;
    exportSectionTitle: string;
    exportSectionSub: string;
    samplePacketTitle: string;
    downloadGeoJsonBtn: (count: number) => string;
    downloadReportsBtn: string;
    mapPickerLabel: string;
    lakePresetPlaceholder: string;
    pinnedSpotLabel: string;
    resetReportsBtn: string;
    formatsExplained: string;
    sampleMetaLine: (checks: number) => string;
    sampleSummaries: Record<string, string>;
  };
}

export const COPY: Record<LangCode, CopyBundle> = {
  en: {
    brand: "GroundTruth",
    nav: {
      howItWorks: "Our story",
      realTraps: "Real traps",
      protectLakes: "Protect a lake",
      cta: "Check a plot",
    },
    terms: {
      ftlLabel: "FTL",
      ftlTip: "Full Tank Level: the highest shoreline a lake reaches during full monsoon rains. Building inside it is illegal.",
      bufferLabel: "no-build buffer",
      bufferTip: "A protected 9 m to 30 m strip outside the lake edge where permanent construction is banned.",
      ecLabel: "Encumbrance Certificate (EC)",
      ecTip: "An official sub-registrar record listing every past sale, loan, or legal claim registered on a plot.",
      rajakaluveLabel: "Rajakaluve",
      rajakaluveTip: "Primary stormwater drains connecting Bengaluru lakes, protected by a 15 m to 50 m no-build zone.",
      kmlLabel: "KML (Google Earth)",
      kmlTip: "A standard map file that opens directly inside free Google Earth so lawyers or judges can inspect boundaries.",
      geojsonLabel: "GeoJSON (Open Map Data)",
      geojsonTip: "An open developer-friendly coordinate format used by journalists, QGIS, and municipal planners.",
    },
    cities: {
      hyderabad: { name: "Hyderabad", state: "Telangana" },
      bengaluru: { name: "Bengaluru", state: "Karnataka" },
      universal: { name: "Any Indian City", state: "Pan-India" },
    },
    home: {
      scenes: [
        {
          id: "lake",
          tabLabel: "01 Lake Edge, Hyderabad",
          caption: "Durgam Cheruvu shoreline — apartments built inches from protected FTL water.",
        },
        {
          id: "drain",
          tabLabel: "02 Wetland Fill, Bengaluru",
          caption: "Dry red earth dumped over seasonal wetland before summer plot sales.",
        },
        {
          id: "story",
          tabLabel: "03 The ₹1 Lakh Story",
          caption: "A family checking paper deeds on-site before realising the portal was never updated.",
        },
      ],
      headline: "Before you pay a ₹1 lakh plot advance, see what the land remembers.",
      subhead:
        "Sellers hand you new brochures and old printouts. Inspect 40 years of satellite water history and official state land records before you pay—open-source and local to your browser.",
      primaryCta: "Check a plot",
      secondaryCta: "Check an existing home",
      pledge: "MIT Open Source · Non-commercial · No tracking · Nothing leaves your browser",
      visualStoryHeading: "Why I built this after my father lost ₹1,00,000",
      visualStorySub: "What actually happened to my family—and what it taught me.",
      step1Title: "1. My father liked the venture",
      step1Desc: "Trusting the seller's papers, he paid ₹1,00,000 as an advance.",
      step2Title: "2. Three months of chasing",
      step2Desc: "We kept following up for a registration date that never arrived.",
      step3Title: "3. Old paper, silent portal",
      step3Desc: "The deeds were outdated, the portal wasn't updated, and he kept our money.",
      step4Title: "4. What I learned",
      step4Desc: "The truth existed across scattered portals—ordinary families just couldn't see it.",
      pathsHeading: "Start with what you need today",
      pathBuyTitle: "About to pay an advance on a plot",
      pathBuyDesc: "Verify 40-year water history and run 6 plain-language checks before handing over cash.",
      pathBuyCta: "Check a plot",
      pathOwnerTitle: "Checking a home you already own",
      pathOwnerDesc: "Measure distance from your house to mapped lake edges and drain buffer lines.",
      pathOwnerCta: "Check lake distance",
      pathWatchTitle: "Protecting a neighborhood lake",
      pathWatchDesc: "Log mud-dumping or encroachments without naming private individuals.",
      pathWatchCta: "Report lake dumping",
      casesHeading: "Three real traps happening across India",
      casesSub: "Documented city patterns across Hyderabad and Bengaluru. Click any trap to inspect it live.",
      case1Title: "Old printed paper vs. unupdated state portal",
      case1Body:
        "Sellers show older printed deeds while Telangana Bhu Bharati or Karnataka Kaveri 2.0 hides pending mutations or civil court stays.",
      case1Cta: "Run the 6 paper checks",
      case2Title: "Summer-filled lakebeds in Hyderabad",
      case2Body:
        "Builders dump soil on dry lake margins; years later HMDA rules and HYDRAA mark houses inside the 30 m buffer.",
      case2Cta: "Inspect Durgam Cheruvu live",
      case3Title: "Drain & buffer blind spots in Bengaluru",
      case3Body:
        "Survey lines appear clean while 50 m Rajakaluve stormwater buffers and court orders stay hidden.",
      case3Cta: "Inspect Bellandur Lake live",
      commonsHeading: "Open civic infrastructure, not a commercial portal",
      commonsBody:
        "Commercial property sites monetize leads and obscure flood-zone risks. GroundTruth is MIT-licensed civic infrastructure so families, journalists, and resident groups can verify public records together.",
      footerLeft: "GroundTruth · Built by Vashishta Parikipandla · MIT Open Source",
      footerRight: "Data: EC JRC Water (1984–2024) · OpenStreetMap · Esri · Not legal advice",
    },
    check: {
      step1Label: "1. Find the land",
      step2Label: "2. Water & buffers",
      step3Label: "3. Seller's papers",
      step1Title: "Where is the plot or house located?",
      step1Hint:
        "Pick your city, type an area or lake name, or paste a Google Maps pin sent by the seller.",
      cityContextLabel: "Search inside",
      searchPlaceholder: "e.g. Kondapur, Bellandur, Ameenpur, or Google Maps link",
      searchBtn: "Check this place",
      searching: "Searching...",
      previewLabel: "Live satellite + 40-year water map preview",
      exampleCardsTitle: "Or click a real area to preview what GroundTruth shows",
      step2Title: "What 40 years of satellites & lake rules show",
      checkingPrefix: "Checking",
      tapPinHint: "Tap anywhere on the map or drag the red pin.",
      backToLocation: "Change location",
      nearestLakeLabel: "Nearest mapped lake",
      distanceLabel: "Distance to edge",
      nextToPapers: "Next: Check the seller's papers",
      verifyPortalPrefix: "Verify survey number on",
      waterToggle: "Show 1984–2024 historical water",
      satToggle: "Satellite",
      streetToggle: "Street map",
      legendLake: "Mapped lake boundary (34 lakes)",
      legendBuffer: "No-build buffer ring",
      legendWater: "Blue = Water seen by satellite (1984–2024)",
      riskHeadlines: {
        inside_ftl: "Inside mapped lake boundary",
        inside_buffer: "Inside statutory no-build buffer",
        watch_zone: "Near a mapped lake (inspect water layer)",
        outside_mapped: "Outside our 34 mapped lakes — check blue water layer",
      },
      riskBodies: {
        inside_ftl: (lake) =>
          `This pin falls inside the mapped boundary of ${lake}. Buying or building residential plots here carries severe demolition and legal risk.`,
        inside_buffer: (lake, dist, buf) =>
          `This pin is ${dist} m from ${lake}'s edge—inside the ${buf} m no-construction buffer. Do not pay an advance without official government clearance.`,
        watch_zone: (lake, dist) =>
          `This pin is ${dist} m from ${lake}'s edge. Check the blue 1984–2024 water shading on the map and verify nearby stormwater drains.`,
        outside_mapped: (lake, dist, count) =>
          `This pin is ${dist} m from the nearest of our ${count} mapped lakes (${lake}). That does not prove safety: inspect the blue 1984–2024 water shading on the map and verify your survey number on the state portal.`,
      },
      step3Title: "Before you hand over money",
      step3Sub: "One simple check at a time. Nothing leaves your browser.",
      checkCounter: (curr, total, state) => `Check ${curr} of ${total} · ${state}`,
      backToMap: "Back to water map",
      stateActionLabel: (state) => `${state} check:`,
      yesVerified: "Yes, I checked this directly",
      noFlag: "No / Only saw seller's printout",
      notYet: "Haven't checked yet",
      prevQ: "Previous",
      nextQ: "Next check",
      seeVerdict: "See verdict",
      holdTitle: "Hold your advance right now",
      readyTitle: "Core technical checks cleared — take to an independent lawyer",
      verdictLocationPrefix: "Location:",
      verdictVerifiedPrefix: "Checks verified:",
      verdictWarning: "Never rush into a cash advance while records remain unverified.",
      copySummary: "Copy summary for WhatsApp / family",
      copied: "Copied to clipboard",
      downloadReport: "Download summary (.json)",
      downloadKml: "Download map packet (.kml)",
      reviewAnswers: "Review answers",
      officialPortalsHeading: (state) => `Official ${state} portals to verify directly`,
      portalWhatToCheck: {
        hmda_lakes: "Verify Lake ID, Preliminary/Final FTL notification, and affected Survey Numbers.",
        ts_bhu_bharati: "Match current Pattadar name, extent, and confirm no unupdated legacy mutation lag.",
        ts_igrs: "Pull 30-year Encumbrance Certificate and verify survey number is not in Prohibited (22A) list.",
        ka_dishaank: "Match physical GPS point to Survey/Hissa boundary (note: does NOT show civil court disputes).",
        ka_kaveri: "Pull online EC + cross-check physically at SRO for pre-digitization & civil court decree gaps.",
        ka_bhoomi: "Verify latest Mutation Register (MR) entry and 11-E survey sketch for sub-divided plots.",
        ecourts_india: "Search pending civil suits, injunction stays, and partition disputes in the local district.",
        ngdr_india: "Check state SRO portals for 30-year Encumbrance Certificate and live mutation updates.",
        wetlands_india: "Verify notified state wetlands, catchment rules, and municipal master plan buffers.",
      },
      disclaimer:
        "GroundTruth runs strictly inside your browser and does not replace a certified Sub-Registrar Office search or an independent property lawyer.",
      methodologyLink: "Spatial methodology, data limits & source (MIT)",
      plainMeaningPrefix: "Plain meaning:",
      universalRiskHeadline: "Universal 40-year satellite mode",
      universalRiskBody: (count) =>
        `Official FTL lines are not pre-loaded for this city yet (currently showing ${count} pilot outlines in Hyderabad & Bengaluru). Inspect the blue 1984–2024 water shading on the map—or load a local .geojson boundary file below to measure buffer distance directly in your browser.`,
      loadGeoJsonBtn: "Load city boundary (.geojson)",
      customLayersLoaded: (n) => `${n} custom boundary loaded`,
      clearGeoJsonBtn: "Clear",
      flaggedWord: "flagged",
      pendingWord: "pending",
      scanner: {
        toggleLabel: "Optional: Scan EC or sale deed text locally in your browser",
        hint: "Paste text from an online Encumbrance Certificate or upload a .txt/.csv extract. Zero bytes leave your phone.",
        placeholder: "Paste EC period, remarks, 22A / court / GPA notes here to check for hidden red flags...",
        loadSampleBtn: "Try sample risky EC text",
        uploadFileBtn: "Choose .txt / .csv file",
        clearBtn: "Clear",
        cleanMsg: "No common red-flag keywords found in this text—still verify live SRO & court records.",
        yearsSpanPrefix: "Years detected:",
      },
      questions: [
        {
          id: "live_portal_date",
          title: "Did you check the LIVE government land portal yourself today (not broker printouts)?",
          whyItMatters:
            "Brokers often show old printed papers while the live portal is unupdated or shows a pending dispute.",
          loopholeExposed: "Old paper vs. unupdated portal lag",
          stateNote: {
            hyderabad: "Open Telangana Bhu Bharati with the seller present before paying even ₹10,000.",
            bengaluru: "Pull a fresh Bhoomi RTC and Mutation Register by Survey/Hissa number today.",
            universal: "Open your state's live Revenue / Mutation portal (e.g. Bhulekh, AnyROR, Patta Chitta, Mahabhulekh) with the seller present.",
          },
        },
        {
          id: "thirty_year_ec",
          title: "Did you verify a continuous 30-year Encumbrance Certificate (EC), including old SRO books?",
          whyItMatters:
            "Short online ECs can show 'Nil' even when older sales or mortgages exist in pre-digitized Sub-Registrar records.",
          loopholeExposed: "Online EC gaps & double registration",
          stateNote: {
            hyderabad: "Pull Form 15/16 EC on IGRS Telangana and check for unregistered agreements.",
            bengaluru: "Pair Kaveri 2.0 online EC with a physical SRO search for pre-2004 deeds.",
            universal: "Request a continuous 30-year Encumbrance Certificate and physically check Sub-Registrar index books prior to digitization.",
          },
        },
        {
          id: "court_and_prohibited",
          title: "Did you check Civil Court disputes and Prohibited Property (22A) lists separately?",
          whyItMatters:
            "Registration software does not automatically show civil court stays or inherited family partition suits.",
          loopholeExposed: "Missing civil court stays & 22A blocks",
          stateNote: {
            hyderabad: "Check IGRS 22A Prohibited list and eCourts district cases by survey number.",
            bengaluru: "Search eCourts separately—Kaveri 2.0 lacks automated civil court decree sync.",
            universal: "Search eCourts India district civil registries and check state prohibited/assigned land notifications separately.",
          },
        },
        {
          id: "ftl_water_history",
          title: "Did you verify both the official lake FTL/drain map AND the 40-year satellite water layer?",
          whyItMatters:
            "Even buildings with old local permissions get demolished if any corner overlaps a lake FTL or drain buffer.",
          loopholeExposed: "Dry-season lakebed filling",
          stateNote: {
            hyderabad: "Check lakes.hmda.gov.in for FTL/buffer sketches alongside our satellite map.",
            bengaluru: "Verify Dishaank and check 30 m lake / 50 m Rajakaluve drain rules.",
            universal: "Check the municipal Development Plan / State Wetland Atlas and verify no 1984–2024 water shading touches the plot.",
          },
        },
        {
          id: "subdivision_sketch",
          title: "If buying a sub-plot from a larger survey number, is there an official surveyed sketch?",
          whyItMatters:
            "Unmeasured shares of large survey numbers cause boundary overlaps and blocked registrations.",
          loopholeExposed: "Missing 11-E / layout sanction",
          stateNote: {
            hyderabad: "Verify HMDA/DTCP layout approval number; avoid verbal gram panchayat claims.",
            bengaluru: "Demand an official 11-E sketch from Mojini V3 and BDA/BMRDA layout approval.",
            universal: "Demand an official surveyed subdivision sketch and RERA / Town Planning layout approval number.",
          },
        },
        {
          id: "escrow_agreement",
          title: "Are you paying ONLY via bank transfer against a signed agreement with a refund clause?",
          whyItMatters:
            "Cash tokens without written registration deadlines leave families helpless if the seller stalls.",
          loopholeExposed: "Informal cash advance trap",
          stateNote: {
            hyderabad: "Never pay cash advance; put survey no., EC check, and a 15-day refund clause in writing.",
            bengaluru: "Pay only to the verified RTC owner's bank account against a written agreement.",
            universal: "Pay only via bank transfer to the verified record-holder against a signed Agreement of Sale with a clear refund deadline.",
          },
        },
      ],
    },
    watch: {
      title: "Report lake filling or encroachment",
      subtitle:
        "Log soil dumping or construction inside a public lake boundary without naming private individuals—and export structured evidence for Resident Welfare Associations and journalists.",
      formTitle: "1. Submit a public lake observation",
      formSub:
        "Click the map or enter the lake name. Saved locally in your browser so you can export an evidence card right away.",
      lakeLabel: "Lake name",
      lakePlaceholder: "e.g. Durgam Cheruvu or Bellandur Lake",
      areaLabel: "Ward or landmark (no personal names)",
      areaPlaceholder: "e.g. North inlet drain / Kondapur edge",
      categoryLabel: "What did you see?",
      cat1: "Construction inside lake / buffer zone",
      cat2: "Soil or debris dumped into lakebed",
      cat3: "Stormwater drain (nala / Rajakaluve) blocked",
      noteLabel: "Short factual note",
      notePlaceholder: "Describe what changed and when you saw it...",
      submitBtn: "Save report to evidence list",
      submitFeedback:
        "Added to the community list beside this form. Use the evidence preview below to share it with your RWA or reporter.",
      recentHeading: (city) => `Recent reports in ${city}`,
      recentSub:
        "Includes sample prototype filings plus any reports you add locally. Switch city here, and confirm only if you saw it physically.",
      confirmBtn: "Confirm I saw this too",
      confirmedThanks: "Added your local confirmation.",
      statusSatellite: "Matched with satellite water",
      statusConfirmed: "Confirmed by 2+ locals",
      statusNeedsCheck: "Needs 1 more local check",
      localChecksCount: (n) => `${n} local check(s)`,
      rulesHeading: "How we keep reports safe from fake complaints",
      rule1Title: "1. Checked against 40-year satellite photos",
      rule1Desc: "Every claim is compared directly against 1984–2024 surface water data.",
      rule2Title: "2. Zero personal names",
      rule2Desc: "Only public lake names and survey numbers are allowed—never private individuals.",
      rule3Title: "3. Two independent locals must confirm",
      rule3Desc: "A single report stays flagged 'Needs 1 more check' until a second resident verifies it.",
      exportSectionTitle: "How lawyers, RWAs & reporters use this evidence",
      exportSectionSub:
        "Instead of blind downloads, here is what an open evidence packet contains—ready to open in free Google Earth or newsroom mapping software.",
      samplePacketTitle: "Sample Open Evidence Packet (Zero Personal Data)",
      downloadGeoJsonBtn: (count) => `Download ${count} lake outlines`,
      downloadReportsBtn: "Download community reports",
      mapPickerLabel: "Pin exact spot on the lake map (or choose a lake)",
      lakePresetPlaceholder: "Jump to a mapped lake…",
      pinnedSpotLabel: "Pinned location:",
      resetReportsBtn: "Reset local reports",
      formatsExplained: "Formats explained:",
      sampleMetaLine: (checks) =>
        `Source: EC JRC Water (1984–2024) + ${checks} local checks · Personal names: none`,
      sampleSummaries: {
        "WF-HYD-01":
          "Historical JRC water occurrence shows seasonal inundation along north-eastern margin where fresh earth-filling is visible.",
        "WF-HYD-02":
          "Geotagged boundary photos cross-checked by 2 RWA stewards against HMDA FTL notification perimeter.",
        "WF-BLR-01":
          "Inflow drain corridor narrows within 50m primary Rajakaluve centerline; visible on satellite & citizen geotags.",
        "WF-BLR-02":
          "Single geotagged photo submitted; awaiting 2nd independent steward verification against KTCDA buffer.",
      },
    },
  },

  // Telugu, Kannada, and Hindi complete bundles
  te: {
    brand: "GroundTruth",
    nav: {
      howItWorks: "మా కథ",
      realTraps: "నిజమైన మోసాలు",
      protectLakes: "చెరువును కాపాడండి",
      cta: "ప్లాట్ చెక్",
    },
    terms: {
      ftlLabel: "FTL",
      ftlTip: "Full Tank Level: చెరువు పూర్తిగా నిండినప్పుడు నీరు చేరే గరిష్ట సరిహద్దు. దీని లోపల ఇళ్లు కట్టడం చట్టవిరుద్ధం.",
      bufferLabel: "బఫర్ జోన్",
      bufferTip: "చెరువు అంచు వెలుపల 9 మీ నుండి 30 మీ వరకు నిర్మాణాలు నిషేధించబడిన రక్షణ ప్రాంతం.",
      ecLabel: "ఎన్‌కంబరెన్స్ సర్టిఫికెట్ (EC)",
      ecTip: "ఆ స్థలంపై గతంలో జరిగిన అమ్మకాలు, తనఖాలు లేదా కోర్టు అగ్రిమెంట్లను చూపే ప్రభుత్వ రిజిస్ట్రేషన్ రికార్డు.",
      rajakaluveLabel: "రాజకాలువ",
      rajakaluveTip: "బెంగళూరు చెరువులను కలిపే ప్రధాన వర్షపు నీటి కాలువలు; వీటికి 15–50 మీ బఫర్ ఉంటుంది.",
      kmlLabel: "KML (Google Earth)",
      kmlTip: "Google Earth లో నేరుగా తెరుచుకునే మ్యాప్ ఫైల్—లాయర్లు, కోర్టులు సులభంగా చూడగలరు.",
      geojsonLabel: "GeoJSON (ఓపెన్ మ్యాప్ డేటా)",
      geojsonTip: "జర్నలిస్టులు మరియు QGIS వంటి ఉచిత మ్యాప్ సాఫ్ట్‌వేర్లు వాడే ఓపెన్ కోఆర్డినేట్ ఫార్మాట్.",
    },
    cities: {
      hyderabad: { name: "హైదరాబాద్", state: "తెలంగాణ" },
      bengaluru: { name: "బెంగళూరు", state: "కర్ణాటక" },
      universal: { name: "భారతదేశంలో ఏ నగరమైనా", state: "భారత్" },
    },
    home: {
      scenes: [
        {
          id: "lake",
          tabLabel: "01 చెరువు అంచు, హైదరాబాద్",
          caption: "దుర్గం చెరువు తీరం — రక్షిత FTL నీటి పక్కనే నిర్మించిన అపార్ట్‌మెంట్లు.",
        },
        {
          id: "drain",
          tabLabel: "02 చెరువు పూడ్చివేత, బెంగళూరు",
          caption: "వేసవిలో చెరువు భాగంలో ఎర్ర మట్టి పోసి ప్లాట్లుగా చూపించడం.",
        },
        {
          id: "story",
          tabLabel: "03 ₹1 లక్ష కథ",
          caption: "పోర్టల్ అప్‌డేట్ చూడకుండా పాత కాగితాలు నమ్మి డబ్బు ఇచ్చిన కుటుంబం.",
        },
      ],
      headline: "₹1 లక్ష అడ్వాన్స్ ఇచ్చే ముందు, ఆ భూమి 40 ఏళ్ల చరిత్ర ఏం చెబుతుందో చూడండి.",
      subhead:
        "బ్రోకర్లు కొత్త బ్రోచర్లు, పాత కాగితాలు చూపిస్తారు. డబ్బు ఇచ్చే ముందు 40 ఏళ్ల శాటిలైట్ నీటి చరిత్రను, ప్రభుత్వ పోర్టల్ వివరాలను మీ బ్రౌజర్‌లోనే సురక్షితంగా తనిఖీ చేయండి.",
      primaryCta: "ప్లాట్ చెక్ చేయండి",
      secondaryCta: "ఇప్పటికే ఉన్న ఇంటిని చెక్ చేయండి",
      pledge: "MIT ఓపెన్ సోర్స్ · ప్రజా ప్రయోజన టూల్ · ట్రాకింగ్ లేదు · ఏ సమాచారం ఫోన్ దాటి వెళ్లదు",
      visualStoryHeading: "మా నాన్నగారు ₹1,00,000 నష్టపోయిన తర్వాత దీన్ని ఎందుకు తయారు చేశాను",
      visualStorySub: "మా కుటుంబంతో నిజంగా ఏం జరిగింది—నేను నేర్చుకున్నది.",
      step1Title: "1. నాన్నగారికి వెంచర్ నచ్చింది",
      step1Desc: "అమ్మేవారి కాగితాలు నమ్మి ₹1,00,000 అడ్వాన్స్ ఇచ్చారు.",
      step2Title: "2. మూడు నెలల నిరీక్షణ",
      step2Desc: "రిజిస్ట్రేషన్ తేదీ కోసం తిరుగుతూనే ఉన్నాము కానీ రాలేదు.",
      step3Title: "3. పాత కాగితం, ఖాళీ పోర్టల్",
      step3Desc: "కాగితాలు పాతవి, పోర్టల్ అప్‌డేట్ కాలేదు; డబ్బు తిరిగి ఇవ్వలేదు.",
      step4Title: "4. నేను నేర్చుకున్నది",
      step4Desc: "నిజమైన రికార్డులు ఉన్నాయి—కానీ సామాన్య కుటుంబాలకు కనిపించవు.",
      pathsHeading: "మీకు ఇప్పుడు ఏం కావాలో ఎంచుకోండి",
      pathBuyTitle: "ప్లాట్‌కు అడ్వాన్స్ ఇవ్వబోతున్నాను",
      pathBuyDesc: "డబ్బు ఇచ్చే ముందు 40 ఏళ్ల నీటి చరిత్ర మరియు 6 కాగితాల తనిఖీలు చూడండి.",
      pathBuyCta: "ప్లాట్ చెక్ చేయండి",
      pathOwnerTitle: "ఇప్పటికే ఉన్న ఇంటిని చెక్ చేయండి",
      pathOwnerDesc: "మీ ఇల్లు చెరువు అంచుకు మరియు బఫర్ జోన్‌కు ఎంత దూరంలో ఉందో చూడండి.",
      pathOwnerCta: "చెరువు దూరం చూడండి",
      pathWatchTitle: "చెరువును కాపాడండి",
      pathWatchDesc: "వ్యక్తుల పేర్లు లేకుండా మట్టి పోయడం లేదా అక్రమ నిర్మాణాలను నమోదు చేయండి.",
      pathWatchCta: "ఫిర్యాదు నమోదు చేయండి",
      casesHeading: "భారత నగరాల్లో జరుగుతున్న 3 నిజమైన మోసాలు",
      casesSub: "హైదరాబాద్, బెంగళూరులలో నమోదైన వాస్తవ ఘటనలు. లైవ్ మ్యాప్ చూడటానికి క్లిక్ చేయండి.",
      case1Title: "పాత కాగితాలు vs అప్‌డేట్ కాని పోర్టల్",
      case1Body: "భూ భారతి లేదా కావేరి 2.0 లో పెండింగ్ కేసులు ఉన్నా పాత ప్రింట్లు చూపిస్తారు.",
      case1Cta: "6 పేపర్ చెక్స్ చూడండి",
      case2Title: "హైదరాబాద్‌లో వేసవిలో పూడ్చిన చెరువులు",
      case2Body: "ఎండాకాలంలో మట్టి పోసి ప్లాట్లు వేస్తారు; తర్వాత HYDRAA 30 మీ బఫర్‌లో గుర్తిస్తుంది.",
      case2Cta: "దుర్గం చెరువు లైవ్‌లో చూడండి",
      case3Title: "బెంగళూరులో రాజకాలువ & డ్రెయిన్ బఫర్",
      case3Body: "దిశాంక్‌లో లైన్ కనిపించినా 50 మీ రాజకాలువ బఫర్, కోర్టు స్టేలు కనిపించవు.",
      case3Cta: "బెల్లందూరు లైవ్‌లో చూడండి",
      commonsHeading: "ఇది వ్యాపార పోర్టల్ కాదు—ప్రజల కోసం ఓపెన్ టూల్",
      commonsBody:
        "వ్యాపార సైట్లు మీ ఫోన్ నంబర్ అమ్ముతాయి. GroundTruth MIT ఓపెన్ సోర్స్ సాఫ్ట్‌వేర్‌గా ఉండి కుటుంబాలు, జర్నలిస్టులు, RWAలు ప్రజా రికార్డులను పరిశీలించడానికి సహాయపడుతుంది.",
      footerLeft: "GroundTruth · వశిష్ట పరికిపండ్ల · MIT ఓపెన్ సోర్స్",
      footerRight: "డేటా: EC JRC (1984–2024) · OpenStreetMap · Esri · ఇది లాయర్ సలహా కాదు",
    },
    check: {
      step1Label: "1. స్థలం గుర్తించండి",
      step2Label: "2. నీరు & బఫర్",
      step3Label: "3. కాగితాల తనిఖీ",
      step1Title: "మీరు చూస్తున్న ప్లాట్ లేదా ఇల్లు ఎక్కడ ఉంది?",
      step1Hint: "నగరాన్ని ఎంచుకోండి, ప్రాంతం లేదా చెరువు పేరు రాయండి, లేదా Google Maps పిన్ పేస్ట్ చేయండి.",
      cityContextLabel: "వెతకాల్సిన నగరం",
      searchPlaceholder: "ఉదా. కొండాపూర్, బెల్లందూరు, అమీన్‌పూర్ లేదా Google Maps లింక్",
      searchBtn: "ఈ స్థలాన్ని చూడు",
      searching: "వెతుకుతోంది...",
      previewLabel: "లైవ్ శాటిలైట్ + 40 ఏళ్ల నీటి మ్యాప్ ప్రివ్యూ",
      exampleCardsTitle: "లేదా అసలు మ్యాప్ ఎలా ఉంటుందో చూడటానికి ఒక ప్రాంతాన్ని క్లిక్ చేయండి",
      step2Title: "40 ఏళ్ల శాటిలైట్ నీటి చరిత్ర & హద్దుల ఫలితం",
      checkingPrefix: "తనిఖీ చేస్తున్న ప్రాంతం:",
      tapPinHint: "మ్యాప్‌పై నొక్కండి లేదా ఎరుపు పిన్‌ను కదపండి.",
      backToLocation: "స్థలం మార్చండి",
      nearestLakeLabel: "దగ్గరలో ఉన్న చెరువు",
      distanceLabel: "హద్దు నుండి దూరం",
      nextToPapers: "తర్వాత: అమ్మేవారి కాగితాలు చెక్ చేయండి",
      verifyPortalPrefix: "అధికారిక సర్వే నంబర్ ఇక్కడ చూడండి:",
      waterToggle: "1984–2024 పాత నీటి చరిత్ర చూపించు",
      satToggle: "శాటిలైట్",
      streetToggle: "సాధారణ మ్యాప్",
      legendLake: "గుర్తించిన చెరువు హద్దు (34 చెరువులు)",
      legendBuffer: "కట్టడాల నిషేధిత బఫర్ వలయం",
      legendWater: "నీలం = 1984–2024 మధ్య శాటిలైట్ చూసిన నీరు",
      riskHeadlines: {
        inside_ftl: "చెరువు హద్దు లోపల ఉంది",
        inside_buffer: "నిషేధిత బఫర్ జోన్ లోపల ఉంది",
        watch_zone: "చెరువుకు దగ్గరలో ఉంది (నీటి చరిత్ర చూడండి)",
        outside_mapped: "మా 34 చెరువుల వెలుపల ఉంది — నీటి రంగు చూడండి",
      },
      riskBodies: {
        inside_ftl: (lake) =>
          `ఈ పిన్ ${lake} చెరువు హద్దు లోపల ఉంది. ఇక్కడ ప్లాట్ కొనడం లేదా కట్టడం తీవ్రమైన కూల్చివేత ప్రమాదంలో పడేస్తుంది.`,
        inside_buffer: (lake, dist, buf) =>
          `ఈ పిన్ ${lake} అంచు నుండి ${dist} మీ దూరంలో ఉంది—ఇది ${buf} మీ నిషేధిత బఫర్ జోన్ లోపల. ప్రభుత్వ అనుమతి లేకుండా అడ్వాన్స్ ఇవ్వకండి.`,
        watch_zone: (lake, dist) =>
          `ఈ పిన్ ${lake} అంచు నుండి ${dist} మీ దూరంలో ఉంది. మ్యాప్‌పై నీలం రంగు 1984–2024 నీటి చరిత్రను తప్పక చూడండి.`,
        outside_mapped: (lake, dist, count) =>
          `ఈ పిన్ మా వద్ద ఉన్న ${count} చెరువులలో దగ్గరిదైన ${lake} నుండి ${dist} మీ దూరంలో ఉంది. అయినా నీలం రంగు నీటి జాడను, ప్రభుత్వ పోర్టల్‌లో సర్వే నంబర్‌ను చూడండి.`,
      },
      step3Title: "అడ్వాన్స్ ఇచ్చే ముందు ఇవి చూడండి",
      step3Sub: "ఒక్కో ప్రశ్నకు సమాధానం ఇవ్వండి. ఏ సమాచారం సర్వర్‌కు వెళ్లదు.",
      checkCounter: (curr, total, state) => `తనిఖీ ${curr} / ${total} · ${state}`,
      backToMap: "నీటి మ్యాప్‌కు వెనక్కి",
      stateActionLabel: (state) => `${state} తనిఖీ:`,
      yesVerified: "అవును, నేనే పోర్టల్‌లో చూశాను",
      noFlag: "లేదు / బ్రోకర్ ప్రింట్ మాత్రమే చూశాను",
      notYet: "ఇంకా చెక్ చేయలేదు",
      prevQ: "వెనక్కి",
      nextQ: "తర్వాత ప్రశ్న",
      seeVerdict: "తుది ఫలితం చూడండి",
      holdTitle: "ఇప్పుడే అడ్వాన్స్ ఇవ్వకండి — ఆగండి",
      readyTitle: "ప్రాథమిక తనిఖీలు పూర్తయ్యాయి — లాయర్‌తో చూపించండి",
      verdictLocationPrefix: "ప్రాంతం:",
      verdictVerifiedPrefix: "పూర్తయిన తనిఖీలు:",
      verdictWarning: "రికార్డులు చూడకుండా ఈరోజే క్యాష్ ఇవ్వమని ఒత్తిడి చేస్తే అస్సలు ఇవ్వకండి.",
      copySummary: "కుటుంబం / WhatsApp కోసం కాపీ చేయండి",
      copied: "కాపీ అయింది",
      downloadReport: "సారాంశం డౌన్‌లోడ్ (.json)",
      downloadKml: "Google Earth ఫైల్ (.kml)",
      reviewAnswers: "సమాధానాలు మళ్లీ చూడండి",
      officialPortalsHeading: (state) => `నేరుగా తనిఖీ చేయాల్సిన అధికారిక ${state} పోర్టల్స్`,
      portalWhatToCheck: {
        hmda_lakes: "చెరువు ID, FTL నోటిఫికేషన్ మరియు ప్రభావిత సర్వే నంబర్లను సరిపోల్చండి.",
        ts_bhu_bharati: "ప్రస్తుత పట్టాదారు పేరు, విస్తీర్ణం చూసి పెండింగ్ మ్యుటేషన్ లేదని నిర్ధారించండి.",
        ts_igrs: "30 ఏళ్ల EC తీసి సర్వే నంబర్ 22A నిషేధిత జాబితాలో లేదని చూడండి.",
        ka_dishaank: "GPS పాయింట్‌ను సర్వే/హిస్సా హద్దులతో సరిపోల్చండి (ఇందులో కోర్టు కేసులు కనిపించవు).",
        ka_kaveri: "ఆన్‌లైన్ EC తో పాటు 2004 ముందు పత్రాలు, కోర్టు ఆదేశాల కోసం SRO కార్యాలయంలో చూడండి.",
        ka_bhoomi: "తాజా మ్యుటేషన్ రిజిస్టర్ (MR) మరియు ప్లాట్ల విభజనకు 11-E స్కెచ్ చూసుకోండి.",
        ecourts_india: "స్థానిక జిల్లా కోర్టులో సివిల్ కేసులు లేదా స్టే ఆర్డర్లు ఉన్నాయో వెతకండి.",
        ngdr_india: "మీ రాష్ట్ర రిజిస్ట్రేషన్ పోర్టల్‌లో 30 ఏళ్ల EC మరియు లైవ్ మ్యుటేషన్ చూడండి.",
        wetlands_india: "రాష్ట్ర వెట్‌ల్యాండ్ నియమాలు మరియు మున్సిపల్ బఫర్ జోన్ హద్దులను చూడండి.",
      },
      disclaimer: "GroundTruth బ్రౌజర్‌లో మాత్రమే పనిచేస్తుంది. ఇది లాయర్ సలహాకు ప్రత్యామ్నాయం కాదు.",
      methodologyLink: "ప్రాదేశిక పద్ధతి, పరిమితులు & సోర్స్ కోడ్ (MIT)",
      plainMeaningPrefix: "సులభమైన అర్థం:",
      universalRiskHeadline: "సార్వత్రిక 40-ఏళ్ల శాటిలైట్ మోడ్",
      universalRiskBody: (count) =>
        `ఈ నగరానికి అధికారిక చెరువు హద్దులు ఇంకా ముందుగా లోడ్ కాలేదు (ప్రస్తుతం హైదరాబాద్ & బెంగళూరులోని ${count} హద్దులు ఉన్నాయి). మ్యాప్‌పై నీలం రంగు 1984–2024 నీటి చరిత్ర చూడండి—లేదా మీ నగర .geojson ఫైల్‌ను బ్రౌజర్‌లోనే అప్‌లోడ్ చేయండి.`,
      loadGeoJsonBtn: "నగర హద్దు ఫైల్ లోడ్ (.geojson)",
      customLayersLoaded: (n) => `${n} కస్టమ్ హద్దులు లోడ్ అయ్యాయి`,
      clearGeoJsonBtn: "తొలగించు",
      flaggedWord: "ప్రమాదాలు",
      pendingWord: "బాకీ",
      scanner: {
        toggleLabel: "ఐచ్ఛికం: మీ బ్రౌజర్‌లోనే EC లేదా పత్రాల టెక్స్ట్‌ను స్కాన్ చేయండి",
        hint: "ఆన్‌లైన్ EC టెక్స్ట్‌ను పేస్ట్ చేయండి లేదా .txt/.csv ఫైల్ ఎంచుకోండి. ఏ సమాచారం బయటకు వెళ్లదు.",
        placeholder: "తేదీలు, 22A, కోర్టు లేదా GPA వివరాలను ఇక్కడ పేస్ట్ చేయండి...",
        loadSampleBtn: "నమూనా రిస్క్ EC తో పరీక్షించండి",
        uploadFileBtn: ".txt / .csv ఎంచుకోండి",
        clearBtn: "క్లియర్",
        cleanMsg: "సాధారణ లోపాలు కనిపించలేదు—అయినా లైవ్ SRO మరియు కోర్టు రికార్డులు చూడండి.",
        yearsSpanPrefix: "కనిపించిన సంవత్సరాలు:",
      },
      questions: [
        {
          id: "live_portal_date",
          title: "ఈరోజు మీరే స్వయంగా లైవ్ ప్రభుత్వ పోర్టల్‌లో రికార్డు చూశారా?",
          whyItMatters: "బ్రోకర్లు పాత ప్రింట్లు చూపిస్తారు, కానీ పోర్టల్ అప్‌డేట్ కాకుండా ఉండవచ్చు.",
          loopholeExposed: "పాత కాగితాలు vs పోర్టల్ ఆలస్యం",
          stateNote: {
            hyderabad: "₹10,000 టోకెన్ ఇచ్చే ముందు కూడా అమ్మేవారి సమక్షంలో భూ భారతి పోర్టల్ చూడండి.",
            bengaluru: "ఈరోజే సర్వే/హిస్సా నంబర్‌తో తాజా భూమి RTC తీయండి.",
            universal: "మీ రాష్ట్ర లైవ్ రెవెన్యూ పోర్టల్‌లో యజమాని పేరు, మ్యుటేషన్ ఈరోజే చూడండి.",
          },
        },
        {
          id: "thirty_year_ec",
          title: "30 ఏళ్ల EC మరియు పాత సబ్-రిజిస్ట్రార్ రికార్డులు చూశారా?",
          whyItMatters: "ఆన్‌లైన్ EC లో పాత తనఖాలు లేదా డబుల్ రిజిస్ట్రేషన్లు కనిపించకపోవచ్చు.",
          loopholeExposed: "ఆన్‌లైన్ EC లోపాలు & డబుల్ రిజిస్ట్రేషన్",
          stateNote: {
            hyderabad: "IGRS తెలంగాణలో Form 15/16 EC చూసి పాత అగ్రిమెంట్లు ఉన్నాయో చూడండి.",
            bengaluru: "2004 ముందు పత్రాలకు కావేరి 2.0 తో పాటు SRO కార్యాలయంలో చెక్ చేయండి.",
            universal: "వరుసగా 30 ఏళ్ల EC తీసుకుని పాత SRO పుస్తకాల్లో కూడా చూడండి.",
          },
        },
        {
          id: "court_and_prohibited",
          title: "సివిల్ కోర్టు కేసులు మరియు నిషేధిత ఆస్తుల జాబితా (22A) చూశారా?",
          whyItMatters: "రిజిస్ట్రేషన్ పోర్టల్‌లో కోర్టు స్టేలు ఆటోమేటిక్‌గా కనిపించవు.",
          loopholeExposed: "కనిపించని కోర్టు స్టేలు & 22A జాబితా",
          stateNote: {
            hyderabad: "IGRS 22A జాబితాతో పాటు eCourts లో సర్వే నంబర్ ద్వారా వెతకండి.",
            bengaluru: "eCourts లో విడిగా చూడండి—కావేరి 2.0 లో కోర్టు ఆర్డర్లు ఆటోమేటిక్‌గా రావు.",
            universal: "జిల్లా eCourts లో సివిల్ కేసులు మరియు నిషేధిత భూముల జాబితాను విడిగా తనిఖీ చేయండి.",
          },
        },
        {
          id: "ftl_water_history",
          title: "అధికారిక చెరువు FTL మ్యాప్ మరియు 40 ఏళ్ల శాటిలైట్ నీరు రెండూ చూశారా?",
          whyItMatters: "పాత అనుమతులు ఉన్నా చెరువు బఫర్‌లో ఉంటే కూల్చివేత ప్రమాదం ఉంటుంది.",
          loopholeExposed: "ఎండిన చెరువు స్థలాన్ని పూడ్చి అమ్మడం",
          stateNote: {
            hyderabad: "lakes.hmda.gov.in లో FTL/బఫర్ మ్యాప్ మరియు మా శాటిలైట్ మ్యాప్ చూడండి.",
            bengaluru: "దిశాంక్‌తో పాటు 30 మీ చెరువు / 50 మీ రాజకాలువ నియమాలు చూడండి.",
            universal: "రాష్ట్ర మాస్టర్ ప్లాన్ మరియు 1984–2024 నీటి చరిత్ర మ్యాప్‌ను సరిపోల్చండి.",
          },
        },
        {
          id: "subdivision_sketch",
          title: "పెద్ద సర్వే నంబర్‌లో ప్లాట్ కొంటుంటే అధికారిక 11-E / లేఅవుట్ స్కెచ్ ఉందా?",
          whyItMatters: "కొలతలు లేని భాగం కొంటే హద్దుల గొడవలు వచ్చి రిజిస్ట్రేషన్ ఆగిపోతుంది.",
          loopholeExposed: "11-E స్కెచ్ / లేఅవుట్ అనుమతి లేకపోవడం",
          stateNote: {
            hyderabad: "HMDA/DTCP లేఅవుట్ అనుమతి నంబర్ చూడండి; గ్రామ పంచాయతీ మాటలు నమ్మకండి.",
            bengaluru: "మోజిని V3 ద్వారా 11-E స్కెచ్ మరియు BDA/BMRDA అనుమతి చూడండి.",
            universal: "అధికారిక కొలతల స్కెచ్ మరియు RERA/టౌన్ ప్లానింగ్ అనుమతి నంబర్ తీసుకోండి.",
          },
        },
        {
          id: "escrow_agreement",
          title: "రిఫండ్ షరతు ఉన్న రాతపూర్వక అగ్రిమెంట్‌తో బ్యాంకు ద్వారానే అడ్వాన్స్ ఇస్తున్నారా?",
          whyItMatters: "రాతపూర్వక గడువు లేకుండా క్యాష్ ఇస్తే అమ్మినవారు డబ్బు తిరిగి ఇవ్వరు.",
          loopholeExposed: "క్యాష్ అడ్వాన్స్ మోసం",
          stateNote: {
            hyderabad: "నగదు ఇవ్వకండి; సర్వే నం., EC, 15 రోజుల రిఫండ్ క్లాజ్ రాతపూర్వకంగా ఉంచండి.",
            bengaluru: "RTC లో ఉన్న యజమాని బ్యాంకు ఖాతాకే అగ్రిమెంట్‌తో చెల్లించండి.",
            universal: "రికార్డులో ఉన్న యజమాని బ్యాంకు ఖాతాకు మాత్రమే అగ్రిమెంట్‌తో చెల్లించండి.",
          },
        },
      ],
    },
    watch: {
      title: "చెరువు ఆక్రమణపై రిపోర్ట్ చేయండి",
      subtitle:
        "వ్యక్తుల పేర్లు బయటపెట్టకుండా చెరువుల్లో మట్టి పోయడం లేదా అక్రమ నిర్మాణాలను నమోదు చేయండి.",
      formTitle: "1. చెరువు రిపోర్ట్ నమోదు చేయండి",
      formSub: "మీ బ్రౌజర్‌లో సేవ్ అవుతుంది; తర్వాత RWA లేదా అధికారులకు పంపడానికి డౌన్‌లోడ్ చేసుకోవచ్చు.",
      lakeLabel: "చెరువు పేరు",
      lakePlaceholder: "ఉదా. దుర్గం చెరువు లేదా బెల్లందూరు",
      areaLabel: "వార్డు లేదా గుర్తు (వ్యక్తుల పేర్లు వద్దు)",
      areaPlaceholder: "ఉదా. ఉత్తర నాలా అంచు / కొండాపూర్",
      categoryLabel: "మీరు ఏం చూశారు?",
      cat1: "చెరువు / బఫర్ జోన్‌లో నిర్మాణం",
      cat2: "చెరువులో మట్టి లేదా చెత్త పోయడం",
      cat3: "నాలా / రాజకాలువ మూసివేత",
      noteLabel: "మీరు చూసిన విషయం",
      notePlaceholder: "ఎప్పుడు, ఎక్కడ మార్పు చూశారో రాయండి...",
      submitBtn: "రిపోర్ట్ సేవ్ చేయండి",
      submitFeedback: "మీ స్థానిక జాబితాలో చేరింది. క్రింది నుండి ఫైల్ డౌన్‌లోడ్ చేసి పంచుకోవచ్చు.",
      recentHeading: (city) => `${city} లో తాజా రిపోర్టులు`,
      recentSub: "నమూనా రిపోర్టులతో పాటు మీ స్థానిక రిపోర్టులు ఇక్కడ ఉంటాయి. మీరే చూసి ఉంటేనే నిర్ధారించండి.",
      confirmBtn: "నేనూ ఇది చూశాను",
      confirmedThanks: "మీ నిర్ధారణ నమోదైంది.",
      statusSatellite: "శాటిలైట్ నీటితో సరిపోయింది",
      statusConfirmed: "ఇద్దరు+ స్థానికులు నిర్ధారించారు",
      statusNeedsCheck: "మరో స్థానిక తనిఖీ కావాలి",
      localChecksCount: (n) => `${n} స్థానిక తనిఖీ(లు)`,
      rulesHeading: "నకిలీ ఫిర్యాదులు రాకుండా మేము తీసుకునే జాగ్రత్తలు",
      rule1Title: "1. 40 ఏళ్ల శాటిలైట్ ఆధారం",
      rule1Desc: "ప్రతి రిపోర్టును 1984–2024 నీటి రికార్డుతో సరిపోలుస్తాము.",
      rule2Title: "2. వ్యక్తుల పేర్లు లేవు",
      rule2Desc: "రిపోర్టుల్లో కేవలం చెరువు పేరు, సర్వే నంబర్ మాత్రమే ఉంటాయి.",
      rule3Title: "3. ఇద్దరు స్థానికుల నిర్ధారణ",
      rule3Desc: "ఒక్కరు పంపిన రిపోర్టు రెండో స్థానికుడు నిర్ధారించే వరకు పెండింగ్‌లో ఉంటుంది.",
      exportSectionTitle: "లాయర్లు, RWAలు & జర్నలిస్టుల కోసం",
      exportSectionSub: "Google Earth లేదా వార్తా కథనాలలో నేరుగా తెరవడానికి వీలుగా ఫైల్ లోపల ఏముంటుందో ఇక్కడ చూడండి.",
      samplePacketTitle: "నమూనా సాక్ష్య ప్యాకెట్ (వ్యక్తిగత వివరాలు లేవు)",
      downloadGeoJsonBtn: (count) => `${count} చెరువుల హద్దులు`,
      downloadReportsBtn: "కమ్యూనిటీ రిపోర్టులు",
      mapPickerLabel: "మ్యాప్‌పై కచ్చితమైన చోటు ఎంచుకోండి (లేదా చెరువు ఎంచుకోండి)",
      lakePresetPlaceholder: "గుర్తించిన చెరువును ఎంచుకోండి…",
      pinnedSpotLabel: "ఎంచుకున్న స్థలం:",
      resetReportsBtn: "స్థానిక రిపోర్టులు రీసెట్ చేయండి",
      formatsExplained: "ఫార్మాట్ వివరాలు:",
      sampleMetaLine: (checks) =>
        `మూలం: EC JRC నీటి చరిత్ర (1984–2024) + ${checks} స్థానిక తనిఖీలు · వ్యక్తుల పేర్లు: లేవు`,
      sampleSummaries: {
        "WF-HYD-01":
          "ఈశాన్య అంచున గత 40 ఏళ్ల శాటిలైట్‌లో నీరు ఉన్నట్లు కనిపిస్తోంది; ప్రస్తుతం కొత్త మట్టి పోసినట్లు గుర్తించారు.",
        "WF-HYD-02":
          "ఇద్దరు RWA స్థానికులు HMDA FTL సరిహద్దుతో సరిపోల్చి జియోట్యాగ్ ఫోటోలు నమోదు చేశారు.",
        "WF-BLR-01":
          "ప్రధాన రాజకాలువ 50మీ పరిధిలో నీటి ప్రవాహ మార్గం తగ్గినట్లు శాటిలైట్ మరియు స్థానిక ఫోటోలలో కనిపించింది.",
        "WF-BLR-02":
          "ఒక స్థానిక ఫోటో నమోదైంది; KTCDA బఫర్‌తో సరిపోల్చడానికి రెండో స్థానిక తనిఖీ కోసం వేచి ఉంది.",
      },
    },
  },

  kn: {
    brand: "GroundTruth",
    nav: {
      howItWorks: "ನಮ್ಮ ಕಥೆ",
      realTraps: "ನೈಜ ವಂಚನೆಗಳು",
      protectLakes: "ಕೆರೆ ಉಳಿಸಿ",
      cta: "ನಿವೇಶನ ಪರಿಶೀಲಿಸಿ",
    },
    terms: {
      ftlLabel: "FTL",
      ftlTip: "Full Tank Level: ಮಳೆಗಾಲದಲ್ಲಿ ಕೆರೆ ತುಂಬಿದಾಗ ನೀರು ನಿಲ್ಲುವ ಗರಿಷ್ಠ ಗಡಿ. ಇದರ ಒಳಗೆ ಕಟ್ಟಡ ಅಕ್ರಮ.",
      bufferLabel: "ಬಫರ್ ವಲಯ",
      bufferTip: "ಕೆರೆ ಅಂಚಿನ ಹೊರಗೆ 9 ಮೀ ನಿಂದ 30 ಮೀ ವರೆಗೆ ನಿರ್ಮಾಣ ನಿಷೇಧವಿರುವ ಸುರಕ್ಷಿತ ಪ್ರದೇಶ.",
      ecLabel: "ಎನ್‌ಕಂಬರೆನ್ಸ್ (EC)",
      ecTip: "ಆ ಜಾಗದ ಹಿಂದಿನ ಮಾರಾಟ, ಸಾಲ ಅಥವಾ ನೋಂದಣಿಗಳನ್ನು ತೋರಿಸುವ ಸರ್ಕಾರಿ ಪ್ರಮಾಣಪತ್ರ.",
      rajakaluveLabel: "ರಾಜಕಾಲುವೆ",
      rajakaluveTip: "ಬೆಂಗಳೂರಿನ ಕೆರೆಗಳನ್ನು ಸೇರಿಸುವ ಮುಖ್ಯ ಮಳೆನೀರಿನ ಕಾಲುವೆಗಳು; ಇವುಗಳಿಗೆ 15–50 ಮೀ ಬಫರ್ ಇರುತ್ತದೆ.",
      kmlLabel: "KML (Google Earth)",
      kmlTip: "ಉಚಿತ Google Earth ನಲ್ಲಿ ನೇರವಾಗಿ ತೆರೆಯುವ ನಕ್ಷೆ ಫೈಲ್—ವಕೀಲರು ಸುಲಭವಾಗಿ ನೋಡಬಹುದು.",
      geojsonLabel: "GeoJSON (ಮುಕ್ತ ಡೇಟಾ)",
      geojsonTip: "ಪತ್ರಕರ್ತರು ಮತ್ತು QGIS ತಂತ್ರಾಂಶಗಳು ಬಳಸುವ ಮುಕ್ತ ನಕ್ಷೆ ಫಾರ್ಮ್ಯಾಟ್.",
    },
    cities: {
      hyderabad: { name: "ಹೈದರಾಬಾದ್", state: "ತೆಲಂಗಾಣ" },
      bengaluru: { name: "ಬೆಂಗಳೂರು", state: "ಕರ್ನಾಟಕ" },
      universal: { name: "ಭಾರತದ ಯಾವುದೇ ನಗರ", state: "ಭಾರತ" },
    },
    home: {
      scenes: [
        {
          id: "lake",
          tabLabel: "01 ಕೆರೆ ಅಂಚು, ಹೈದರಾಬಾದ್",
          caption: "ದುರ್ಗಮ್ ಚೆರುವು ದಡ — ರಕ್ಷಿತ FTL ನೀರಿನ ಅಂಚಿನಲ್ಲಿಯೇ ಕಟ್ಟಿದ ಅಪಾರ್ಟ್‌ಮೆಂಟ್‌ಗಳು.",
        },
        {
          id: "drain",
          tabLabel: "02 ಕೆರೆ ಒತ್ತುವರಿ, ಬೆಂಗಳೂರು",
          caption: "ಬೇಸಿಗೆಯಲ್ಲಿ ಕೆರೆ ಜಾಗದಲ್ಲಿ ಮಣ್ಣು ಸುರಿದು ನಿವೇಶನಗಳಾಗಿ ತೋರಿಸುವುದು.",
        },
        {
          id: "story",
          tabLabel: "03 ₹1 ಲಕ್ಷ ಕಥೆ",
          caption: "ಪೋರ್ಟಲ್ ಅಪ್‌ಡೇಟ್ ಆಗದಿರುವುದು ತಿಳಿಯದೆ ಹಳೆಯ ಕಾಗದ ನಂಬಿ ಹಣ ನೀಡಿದ ಕುಟುಂಬ.",
        },
      ],
      headline: "₹1 ಲಕ್ಷ ಅಡ್ವಾನ್ಸ್ ನೀಡುವ ಮೊದಲು, ಆ ಭೂಮಿಯ 40 ವರ್ಷಗಳ ಇತಿಹಾಸ ನೋಡಿ.",
      subhead:
        "ದಲ್ಲಾಳಿಗಳು ಹೊಸ ಬ್ರೋಷರ್ ಮತ್ತು ಹಳೆಯ ಕಾಗದ ತೋರಿಸುತ್ತಾರೆ. ಹಣ ನೀಡುವ ಮೊದಲು 40 ವರ್ಷಗಳ ಉಪಗ್ರಹ ನೀರಿನ ಚಿತ್ರ ಮತ್ತು ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್ ದಾಖಲೆಯನ್ನು ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲಿಯೇ ಪರಿಶೀಲಿಸಿ.",
      primaryCta: "ನಿವೇಶನ ಪರಿಶೀಲಿಸಿ",
      secondaryCta: "ಈಗಾಗಲೇ ಇರುವ ಮನೆಯನ್ನು ಪರಿಶೀಲಿಸಿ",
      pledge: "MIT ಮುಕ್ತ ತಂತ್ರಾಂಶ · ಸಾರ್ವಜನಿಕ ಸಾಧನ · ಟ್ರ್ಯಾಕಿಂಗ್ ಇಲ್ಲ · ನಿಮ್ಮ ದಾಖಲೆ ಎಲ್ಲಿಯೂ ಉಳಿಯುವುದಿಲ್ಲ",
      visualStoryHeading: "ನನ್ನ ತಂದೆ ₹1,00,000 ಕಳೆದುಕೊಂಡ ನಂತರ ಇದನ್ನು ಏಕೆ ನಿರ್ಮಿಸಿದೆ",
      visualStorySub: "ನಮ್ಮ ಕುಟುಂಬಕ್ಕೆ ನಿಜವಾಗಿ ಏನಾಯಿತು—ನಾನು ಕಲಿತದ್ದು.",
      step1Title: "1. ತಂದೆಗೆ ಜಾಗ ಇಷ್ಟವಾಯಿತು",
      step1Desc: "ಮಾರಾಟಗಾರ ತೋರಿಸಿದ ಕಾಗದ ನಂಬಿ ₹1,00,000 ಅಡ್ವಾನ್ಸ್ ನೀಡಿದರು.",
      step2Title: "2. ಮೂರು ತಿಂಗಳ ಅಲೆದಾಟ",
      step2Desc: "ನೋಂದಣಿ ದಿನಾಂಕಕ್ಕಾಗಿ ಕಾದು ಕಾದು ಸುಸ್ತಾದೆವು.",
      step3Title: "3. ಹಳೆಯ ಕಾಗದ, ಖಾಲಿ ಪೋರ್ಟಲ್",
      step3Desc: "ದಾಖಲೆ ಹಳೆಯದಾಗಿತ್ತು, ಪೋರ್ಟಲ್ ಅಪ್‌ಡೇಟ್ ಆಗಿರಲಿಲ್ಲ; ಹಣ ವಾಪಸ್ ಬರಲಿಲ್ಲ.",
      step4Title: "4. ನಾನು ಕಲಿತ ಪಾಠ",
      step4Desc: "ಸತ್ಯ ಸರ್ಕಾರಿ ದಾಖಲೆಗಳಲ್ಲಿ ಇತ್ತು—ಆದರೆ ಸಾಮಾನ್ಯ ಕುಟುಂಬಗಳಿಗೆ ಕಾಣಿಸುತ್ತಿರಲಿಲ್ಲ.",
      pathsHeading: "ನಿಮಗೆ ಇಂದು ಏನು ಬೇಕು ಆಯ್ಕೆಮಾಡಿ",
      pathBuyTitle: "ನಿವೇಶನಕ್ಕೆ ಅಡ್ವಾನ್ಸ್ ನೀಡಲಿದ್ದೇನೆ",
      pathBuyDesc: "ಹಣ ನೀಡುವ ಮೊದಲು 40 ವರ್ಷಗಳ ನೀರಿನ ನಕ್ಷೆ ಮತ್ತು 6 ಕಾಗದ ಪರಿಶೀಲನೆ ಪೂರ್ಣಗೊಳಿಸಿ.",
      pathBuyCta: "ನಿವೇಶನ ಪರಿಶೀಲಿಸಿ",
      pathOwnerTitle: "ನೀವು ಈಗಾಗಲೇ ಹೊಂದಿರುವ ಮನೆಯನ್ನು ಪರಿಶೀಲಿಸಿ",
      pathOwnerDesc: "ನಿಮ್ಮ ಮನೆ ಕೆರೆ ಗಡಿ ಮತ್ತು ಬಫರ್ ವಲಯದಿಂದ ಎಷ್ಟು ದೂರದಲ್ಲಿದೆ ನೋಡಿ.",
      pathOwnerCta: "ಕೆರೆ ದೂರ ಪರಿಶೀಲಿಸಿ",
      pathWatchTitle: "ನೆರೆಹೊರೆಯ ಕೆರೆಯನ್ನು ಉಳಿಸಿ",
      pathWatchDesc: "ವ್ಯಕ್ತಿಗಳ ಹೆಸರು ಹಾಕದೆ ಮಣ್ಣು ಸುರಿಯುವಿಕೆ ಅಥವಾ ಒತ್ತುವರಿ ದಾಖಲಿಸಿ.",
      pathWatchCta: "ಕೆರೆ ವರದಿ ಸಲ್ಲಿಸಿ",
      casesHeading: "ಭಾರತೀಯ ನಗರಗಳಲ್ಲಿ ನಡೆಯುವ 3 ನೈಜ ವಂಚನೆಗಳು",
      casesSub: "ಹೈದರಾಬಾದ್ ಮತ್ತು ಬೆಂಗಳೂರಿನಲ್ಲಿ ದಾಖಲಾದ ನೈಜ ಘಟನೆಗಳು. ನಕ್ಷೆಯಲ್ಲಿ ನೋಡಲು ಕ್ಲಿಕ್ ಮಾಡಿ.",
      case1Title: "ಹಳೆಯ ಕಾಗದ vs ಅಪ್‌ಡೇಟ್ ಆಗದ ಪೋರ್ಟಲ್",
      case1Body: "ಕಾವೇರಿ 2.0 ನಲ್ಲಿ ಕೋರ್ಟ್ ತಡೆ ಅಥವಾ ಹಳೆಯ ವ್ಯವಹಾರ ಮರೆಯಾಗಿರುವಾಗ ಹಳೆಯ ಪ್ರಿಂಟ್ ತೋರಿಸುತ್ತಾರೆ.",
      case1Cta: "6 ದಾಖಲೆ ಪರಿಶೀಲನೆ ನೋಡಿ",
      case2Title: "ಹೈದರಾಬಾದ್‌ನಲ್ಲಿ ಬೇಸಿಗೆಯಲ್ಲಿ ಮುಚ್ಚಿದ ಕೆರೆಗಳು",
      case2Body: "ಮಣ್ಣು ಸುರಿದು ಮಾರಿದ ಜಾಗಗಳು ನಂತರ 30 ಮೀ ಬಫರ್ / HYDRAA ಕ್ರಮಕ್ಕೆ ಸಿಲುಕುತ್ತವೆ.",
      case2Cta: "ದುರ್ಗಮ್ ಚೆರುವು ಲೈವ್ ನೋಡಿ",
      case3Title: "ಬೆಂಗಳೂರಿನಲ್ಲಿ ರಾಜಕಾಲುವೆ & ಬಫರ್ ಕೊರತೆ",
      case3Body: "ದಿಶಾಂಕ್‌ನಲ್ಲಿ ಗಡಿ ಕಂಡರೂ 50 ಮೀ ರಾಜಕಾಲುವೆ ಬಫರ್ ಮತ್ತು ಕೋರ್ಟ್ ತಡೆ ಕಾಣುವುದಿಲ್ಲ.",
      case3Cta: "ಬೆಳ್ಳಂದೂರು ಲೈವ್ ನೋಡಿ",
      commonsHeading: "ಮುಕ್ತ ನಾಗರಿಕ ತಂತ್ರಾಂಶ, ವಾಣಿಜ್ಯ ಪೋರ್ಟಲ್ ಅಲ್ಲ",
      commonsBody:
        "ವಾಣಿಜ್ಯ ತಾಣಗಳು ನಿಮ್ಮ ನಂಬರ್ ಮಾರುತ್ತವೆ. GroundTruth MIT ಮುಕ್ತ ತಂತ್ರಾಂಶವಾಗಿದ್ದು ಕುಟುಂಬಗಳು, ಪತ್ರಕರ್ತರು ಮತ್ತು ನಿವಾಸಿ ಸಂಘಗಳಿಗೆ ಸಾರ್ವಜನಿಕ ದಾಖಲೆ ಪರಿಶೀಲಿಸಲು ನೆರವಾಗುತ್ತದೆ.",
      footerLeft: "GroundTruth · ವಶಿಷ್ಟ ಪರಿಕಿಪಂಡ್ಲ · MIT ಓಪನ್ ಸೋರ್ಸ್",
      footerRight: "ಡೇಟಾ: EC JRC (1984–2024) · OpenStreetMap · Esri · ವಕೀಲರ ಸಲಹೆಗೆ ಬದಲಿಯಲ್ಲ",
    },
    check: {
      step1Label: "1. ಜಾಗ ಗುರುತಿಸಿ",
      step2Label: "2. ನೀರು ಮತ್ತು ಬಫರ್",
      step3Label: "3. ದಾಖಲೆ ಪರಿಶೀಲನೆ",
      step1Title: "ನೀವು ಪರಿಶೀಲಿಸುತ್ತಿರುವ ಜಾಗ ಎಲ್ಲಿದೆ?",
      step1Hint: "ನಗರ ಆಯ್ಕೆಮಾಡಿ, ಪ್ರದೇಶ ಅಥವಾ ಕೆರೆಯ ಹೆಸರು ಹುಡುಕಿ, ಅಥವಾ Google Maps ಪಿನ್ ಹಾಕಿ.",
      cityContextLabel: "ಈ ನಗರದಲ್ಲಿ ಹುಡುಕಿ",
      searchPlaceholder: "ಉದಾ. ಕೊಂಡಾಪುರ, ಬೆಳ್ಳಂದೂರು, ಅಮೀನ್‌ಪುರ ಅಥವಾ Google Maps ಲಿಂಕ್",
      searchBtn: "ಸ್ಥಳ ಹುಡುಕಿ",
      searching: "ಹುಡುಕುತ್ತಿದೆ...",
      previewLabel: "ಲೈವ್ ಉಪಗ್ರಹ + 40 ವರ್ಷದ ನೀರಿನ ನಕ್ಷೆ",
      exampleCardsTitle: "ಅಥವಾ GroundTruth ಏನು ತೋರಿಸುತ್ತದೆ ನೋಡಲು ಒಂದು ಸ್ಥಳ ಕ್ಲಿಕ್ ಮಾಡಿ",
      step2Title: "40 ವರ್ಷಗಳ ಉಪಗ್ರಹ ನೀರಿನ ಇತಿಹಾಸ ಮತ್ತು ಬಫರ್ ಫಲಿತಾಂಶ",
      checkingPrefix: "ಪರಿಶೀಲಿಸುತ್ತಿರುವ ಸ್ಥಳ:",
      tapPinHint: "ನಕ್ಷೆಯ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿ ಅಥವಾ ಕೆಂಪು ಪಿನ್ ಎಳೆಯಿರಿ.",
      backToLocation: "ಸ್ಥಳ ಬದಲಿಸಿ",
      nearestLakeLabel: "ಹತ್ತಿರದ ಗುರುತಿಸಿದ ಕೆರೆ",
      distanceLabel: "ಗಡಿಯಿಂದ ದೂರ",
      nextToPapers: "ಮುಂದೆ: ಮಾರಾಟಗಾರರ ದಾಖಲೆ ಪರಿಶೀಲಿಸಿ",
      verifyPortalPrefix: "ಅಧಿಕೃತ ಸರ್ವೇ ನಂಬರ್ ಇಲ್ಲಿ ಪರಿಶೀಲಿಸಿ:",
      waterToggle: "1984–2024 ನೀರಿನ ಇತಿಹಾಸ ತೋರಿಸಿ",
      satToggle: "ಉಪಗ್ರಹ",
      streetToggle: "ರಸ್ತೆ ನಕ್ಷೆ",
      legendLake: "ಗುರುತಿಸಿದ ಕೆರೆ ಗಡಿ (34 ಕೆರೆಗಳು)",
      legendBuffer: "ನಿರ್ಮಾಣ ನಿಷೇಧಿತ ಬಫರ್ ವಲಯ",
      legendWater: "ನೀಲಿ = 1984–2024ರಲ್ಲಿ ಉಪಗ್ರಹ ಕಂಡ ನೀರು",
      riskHeadlines: {
        inside_ftl: "ಕೆರೆ ಗಡಿ (FTL) ಒಳಗಿದೆ",
        inside_buffer: "ನಿಷೇಧಿತ ಬಫರ್ ವಲಯದ ಒಳಗಿದೆ",
        watch_zone: "ಕೆರೆಯ ಹತ್ತಿರದಲ್ಲಿದೆ (ನೀರಿನ ನಕ್ಷೆ ನೋಡಿ)",
        outside_mapped: "ನಮ್ಮ 34 ಕೆರೆಗಳ ಹೊರಗಿದೆ — ನೀಲಿ ನೀರಿನ ಪದರ ನೋಡಿ",
      },
      riskBodies: {
        inside_ftl: (lake) =>
          `ಈ ಪಿನ್ ${lake} ಕೆರೆಯ ಗಡಿಯ ಒಳಗಿದೆ. ಇಲ್ಲಿ ಜಾಗ ಖರೀದಿ ಅಥವಾ ಮನೆ ನಿರ್ಮಾಣ ತೀವ್ರ ತೆರವು ಅಪಾಯದಲ್ಲಿದೆ.`,
        inside_buffer: (lake, dist, buf) =>
          `ಈ ಪಿನ್ ${lake} ಅಂಚಿನಿಂದ ${dist} ಮೀ ದೂರದಲ್ಲಿದೆ—ಇದು ${buf} ಮೀ ಬಫರ್ ವಲಯದ ಒಳಗೆ. ಸರ್ಕಾರಿ ಸ್ಪಷ್ಟೀಕರಣವಿಲ್ಲದೆ ಅಡ್ವಾನ್ಸ್ ನೀಡಬೇಡಿ.`,
        watch_zone: (lake, dist) =>
          `ಈ ಪಿನ್ ${lake} ಅಂಚಿನಿಂದ ${dist} ಮೀ ದೂರದಲ್ಲಿದೆ. ನಕ್ಷೆಯಲ್ಲಿ ನೀಲಿ ಬಣ್ಣದ 1984–2024 ನೀರಿನ ಜಾಗವನ್ನು ನೋಡಿ.`,
        outside_mapped: (lake, dist, count) =>
          `ಈ ಪಿನ್ ನಮ್ಮ ${count} ಕೆರೆಗಳಲ್ಲಿ ಹತ್ತಿರದ ${lake} ನಿಂದ ${dist} ಮೀ ದೂರದಲ್ಲಿದೆ. ಆದರೆ ಇದು ಸುರಕ್ಷತೆಯ ಖಾತ್ರಿಯಲ್ಲ—ನೀಲಿ ನೀರಿನ ಪದರ ಮತ್ತು ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್ ಪರಿಶೀಲಿಸಿ.`,
      },
      step3Title: "ಅಡ್ವಾನ್ಸ್ ನೀಡುವ ಮೊದಲು ಇವುಗಳನ್ನು ಪರಿಶೀಲಿಸಿ",
      step3Sub: "ಒಂದೊಂದಾಗಿ ಉತ್ತರಿಸಿ. ಯಾವುದೇ ಮಾಹಿತಿ ಸರ್ವರ್‌ಗೆ ಹೋಗುವುದಿಲ್ಲ.",
      checkCounter: (curr, total, state) => `ಪರಿಶೀಲನೆ ${curr} / ${total} · ${state}`,
      backToMap: "ನಕ್ಷೆಗೆ ಹಿಂತಿರುಗಿ",
      stateActionLabel: (state) => `${state} ಪರಿಶೀಲನೆ:`,
      yesVerified: "ಹೌದು, ನಾನೇ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ನೋಡಿದ್ದೇನೆ",
      noFlag: "ಇಲ್ಲ / ದಲ್ಲಾಳಿ ಪ್ರಿಂಟ್ ಮಾತ್ರ ನೋಡಿದ್ದೇನೆ",
      notYet: "ಇನ್ನೂ ಪರಿಶೀಲಿಸಿಲ್ಲ",
      prevQ: "ಹಿಂದೆ",
      nextQ: "ಮುಂದಿನ ಪ್ರಶ್ನೆ",
      seeVerdict: "ಅಂತಿಮ ಸಲಹೆ ನೋಡಿ",
      holdTitle: "ಈಗಲೇ ಅಡ್ವಾನ್ಸ್ ನೀಡಬೇಡಿ — ತಡೆಯಿರಿ",
      readyTitle: "ಪ್ರಾಥಮಿಕ ಪರಿಶೀಲನೆ ಪೂರ್ಣ — ಸ್ವತಂತ್ರ ವಕೀಲರನ್ನು ಕಾಣಿ",
      verdictLocationPrefix: "ಸ್ಥಳ:",
      verdictVerifiedPrefix: "ಪೂರ್ಣಗೊಂಡ ಪರಿಶೀಲನೆ:",
      verdictWarning: "ದಾಖಲೆಗಳನ್ನು ಪೂರ್ತಿ ಪರಿಶೀಲಿಸದೆ ನಗದು ನೀಡುವ ಒತ್ತಡಕ್ಕೆ ಒಳಗಾಗಬೇಡಿ.",
      copySummary: "ಕುಟುಂಬ / WhatsApp ಗಾಗಿ ಕಾಪಿ ಮಾಡಿ",
      copied: "ಕಾಪಿ ಆಗಿದೆ",
      downloadReport: "ವರದಿ ಡೌನ್‌ಲೋಡ್ (.json)",
      downloadKml: "Google Earth ಫೈಲ್ (.kml)",
      reviewAnswers: "ಉತ್ತರಗಳನ್ನು ಮರುಪರಿಶೀಲಿಸಿ",
      officialPortalsHeading: (state) => `ನೇರವಾಗಿ ಪರಿಶೀಲಿಸಬೇಕಾದ ${state} ಪೋರ್ಟಲ್‌ಗಳು`,
      portalWhatToCheck: {
        hmda_lakes: "ಕೆರೆ ID, FTL ಅಧಿಸೂಚನೆ ಮತ್ತು ಸರ್ವೇ ಸಂಖ್ಯೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",
        ts_bhu_bharati: "ಪ್ರಸ್ತುತ ಮಾಲೀಕರ ಹೆಸರು ಮತ್ತು ಬಾಕಿ ಇರುವ ಮ್ಯುಟೇಶನ್ ಇಲ್ಲವೆಂದು ಖಚಿತಪಡಿಸಿ.",
        ts_igrs: "30 ವರ್ಷಗಳ EC ಮತ್ತು 22A ನಿಷೇಧಿತ ಪಟ್ಟಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.",
        ka_dishaank: "GPS ಬಿಂದುವನ್ನು ಸರ್ವೇ/ಹಿಸ್ಸಾ ಗಡಿಗೆ ಹೊಂದಿಸಿ ನೋಡಿ (ಕೋರ್ಟ್ ವ್ಯಾಜ್ಯ ಕಾಣುವುದಿಲ್ಲ).",
        ka_kaveri: "ಆನ್‌ಲೈನ್ EC ಜೊತೆಗೆ 2004ರ ಹಿಂದಿನ ಪತ್ರಗಳು ಮತ್ತು ಕೋರ್ಟ್ ಆದೇಶಗಳಿಗೆ SRO ನೋಡಿ.",
        ka_bhoomi: "ಇತ್ತೀಚಿನ ಮ್ಯುಟೇಶನ್ (MR) ಮತ್ತು ಉಪ-ವಿಭಾಗಗಳಿಗೆ 11-E ಸ್ಕೆಚ್ ಪರಿಶೀಲಿಸಿ.",
        ecourts_india: "ಸ್ಥಳೀಯ ಜಿಲ್ಲಾ ನ್ಯಾಯಾಲಯದಲ್ಲಿ ಸಿವಿಲ್ ದಾವೆ ಅಥವಾ ತಡೆ ಆಜ್ಞೆ ಹುಡುಕಿ.",
        ngdr_india: "ನಿಮ್ಮ ರಾಜ್ಯದ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ 30 ವರ್ಷಗಳ EC ಮತ್ತು ಲೈವ್ ಮ್ಯುಟೇಶನ್ ನೋಡಿ.",
        wetlands_india: "ರಾಜ್ಯ ಜೌಗು ಪ್ರದೇಶದ ನಿಯಮಗಳು ಮತ್ತು ನಗರ ಬಫರ್ ಗಡಿ ಪರಿಶೀಲಿಸಿ.",
      },
      disclaimer: "GroundTruth ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲೇ ನಡೆಯುತ್ತದೆ. ಇದು SRO ದಾಖಲೆ ಅಥವಾ ವಕೀಲರ ಸಲಹೆಗೆ ಬದಲಿಯಲ್ಲ.",
      methodologyLink: "ಪ್ರಾದೇಶಿಕ ವಿಧಾನ, ಮಿತಿಗಳು ಮತ್ತು ಕೋಡ್ (MIT)",
      plainMeaningPrefix: "ಸರಳ ಅರ್ಥ:",
      universalRiskHeadline: "ಸಾರ್ವತ್ರಿಕ 40-ವರ್ಷದ ಉಪಗ್ರಹ ಮೋಡ್",
      universalRiskBody: (count) =>
        `ಈ ನಗರದ ಅಧಿಕೃತ ಕೆರೆ ಗಡಿಗಳು ಇನ್ನೂ ಮೊದಲೇ ಲೋಡ್ ಆಗಿಲ್ಲ (ಪ್ರಸ್ತುತ ಹೈದರಾಬಾದ್ & ಬೆಂಗಳೂರಿನಲ್ಲಿ ${count} ಗಡಿಗಳಿವೆ). ನಕ್ಷೆಯಲ್ಲಿರುವ ನೀಲಿ 1984–2024 ನೀರಿನ ಚಿತ್ರವನ್ನು ನೋಡಿ—ಅಥವಾ ನಿಮ್ಮ ನಗರದ .geojson ಫೈಲ್‌ ಅನ್ನು ಕೆಳಗೆ ಲೋಡ್ ಮಾಡಿ.`,
      loadGeoJsonBtn: "ನಗರದ ಗಡಿ ಲೋಡ್ ಮಾಡಿ (.geojson)",
      customLayersLoaded: (n) => `${n} ಕಸ್ಟಮ್ ಗಡಿ ಲೋಡ್ ಆಗಿದೆ`,
      clearGeoJsonBtn: "ತೆಗೆದುಹಾಕಿ",
      flaggedWord: "ತೊಂದರೆಗಳು",
      pendingWord: "ಬಾಕಿ",
      scanner: {
        toggleLabel: "ಐಚ್ಛಿಕ: ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲಿಯೇ EC ಅಥವಾ ದಾಖಲೆ ಪಠ್ಯವನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ",
        hint: "ಆನ್‌ಲೈನ್ EC ಪಠ್ಯ ಅಂಟಿಸಿ ಅಥವಾ .txt/.csv ಫೈಲ್ ಆಯ್ಕೆಮಾಡಿ. ಯಾವುದೇ ಮಾಹಿತಿ ಹೊರಗೆ ಹೋಗುವುದಿಲ್ಲ.",
        placeholder: "ದಿನಾಂಕಗಳು, 22A, ಕೋರ್ಟ್ ಅಥವಾ GPA ಟಿಪ್ಪಣಿಗಳನ್ನು ಇಲ್ಲಿ ಅಂಟಿಸಿ...",
        loadSampleBtn: "ನಮೂನೆ ಅಪಾಯದ EC ಪರೀಕ್ಷಿಸಿ",
        uploadFileBtn: ".txt / .csv ಆಯ್ಕೆಮಾಡಿ",
        clearBtn: "ತೆರವುಗೊಳಿಸಿ",
        cleanMsg: "ಸಾಮಾನ್ಯ ಅಪಾಯದ ಪದಗಳು ಕಂಡುಬಂದಿಲ್ಲ—ಆದರೂ ಲೈವ್ SRO ಮತ್ತು ಕೋರ್ಟ್ ದಾಖಲೆ ನೋಡಿ.",
        yearsSpanPrefix: "ಕಂಡುಬಂದ ವರ್ಷಗಳು:",
      },
      questions: [
        {
          id: "live_portal_date",
          title: "ನೀವೇ ಇಂದು ನೇರವಾಗಿ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ದಾಖಲೆ ನೋಡಿದ್ದೀರಾ?",
          whyItMatters: "ದಲ್ಲಾಳಿಗಳು ಹಳೆಯ ಕಾಗದ ತೋರಿಸುತ್ತಾರೆ; ಲೈವ್ ಪೋರ್ಟಲ್ ಅಪ್‌ಡೇಟ್ ಆಗದೆ ಇರಬಹುದು.",
          loopholeExposed: "ಹಳೆಯ ಕಾಗದ vs ಪೋರ್ಟಲ್ ವಿಳಂಬ",
          stateNote: {
            hyderabad: "₹10,000 ನೀಡುವ ಮೊದಲೂ ಮಾರಾಟಗಾರರ ಮುಂದೆಯೇ ಭೂ భారತಿ ಲೈವ್ ನೋಡಿ.",
            bengaluru: "ಇಂದೇ ಸರ್ವೇ/ಹಿಸ್ಸಾ ಸಂಖ್ಯೆಯಿಂದ ತಾಜಾ ಭೂಮಿ RTC ಪಡೆಯಿರಿ.",
            universal: "ನಿಮ್ಮ ರಾಜ್ಯದ ಲೈವ್ ಕಂದಾಯ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಮಾಲೀಕರ ಹೆಸರು ಮತ್ತು ಮ್ಯುಟೇಶನ್ ಇಂದೇ ನೋಡಿ.",
          },
        },
        {
          id: "thirty_year_ec",
          title: "30 ವರ್ಷಗಳ EC ಮತ್ತು ಹಳೆಯ SRO ಪುಸ್ತಕ ಪರಿಶೀಲಿಸಿದ್ದೀರಾ?",
          whyItMatters: "ಆನ್‌ಲೈನ್ EC ಯಲ್ಲಿ ಹಳೆಯ ಸಾಲ ಅಥವಾ ಎರಡನೇ ನೋಂದಣಿ ಕಾಣಿಸದೆ ಹೋಗಬಹುದು.",
          loopholeExposed: "ಆನ್‌ಲೈನ್ EC ಕೊರತೆ & ಡಬಲ್ ನೋಂದಣಿ",
          stateNote: {
            hyderabad: "IGRS ತೆಲಂಗಾಣದಲ್ಲಿ Form 15/16 EC ಪರಿಶೀಲಿಸಿ.",
            bengaluru: "2004ರ ಹಿಂದಿನ ಪತ್ರಗಳಿಗೆ ಕಾವೇರಿ 2.0 ಜೊತೆಗೆ SRO ಕಚೇರಿಯಲ್ಲೂ ಪರಿಶೀಲಿಸಿ.",
            universal: "ನಿರಂತರ 30 ವರ್ಷಗಳ EC ಪಡೆದು ಹಳೆಯ SRO ಪುಸ್ತಕಗಳನ್ನೂ ಪರಿಶೀಲಿಸಿ.",
          },
        },
        {
          id: "court_and_prohibited",
          title: "ಸಿವಿಲ್ ಕೋರ್ಟ್ ತಡೆ ಮತ್ತು ನಿಷೇಧಿತ ಆಸ್ತಿ (22A) ಪಟ್ಟಿಯನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ನೋಡಿದ್ದೀರಾ?",
          whyItMatters: "ನೋಂದಣಿ ತಂತ್ರಾಂಶದಲ್ಲಿ ಸಿವಿಲ್ ಕೋರ್ಟ್ ತಡೆ ಆಜ್ಞೆಗಳು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಕಾಣಿಸುವುದಿಲ್ಲ.",
          loopholeExposed: "ಮರೆಯಾದ ಕೋರ್ಟ್ ತಡೆ & 22A ನಿರ್ಬಂಧ",
          stateNote: {
            hyderabad: "IGRS 22A ಪಟ್ಟಿ ಮತ್ತು eCourts ನಲ್ಲಿ ಸರ್ವೇ ನಂಬರ್ ಹುಡುಕಿ.",
            bengaluru: "eCourts ಪ್ರತ್ಯೇಕವಾಗಿ ನೋಡಿ—ಕಾವೇರಿ 2.0 ನಲ್ಲಿ ಕೋರ್ಟ್ ತಡೆ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಬರುವುದಿಲ್ಲ.",
            universal: "ಜಿಲ್ಲಾ eCourts ನಲ್ಲಿ ಸಿವಿಲ್ ಪ್ರಕರಣಗಳು ಮತ್ತು ನಿಷೇಧಿತ ಭೂಮಿ ಪಟ್ಟಿಯನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ನೋಡಿ.",
          },
        },
        {
          id: "ftl_water_history",
          title: "ಅಧಿಕೃತ ಕೆರೆ FTL ನಕ್ಷೆ ಮತ್ತು 40 ವರ್ಷದ ಉಪಗ್ರಹ ನೀರಿನ ಪದರ ನೋಡಿದ್ದೀರಾ?",
          whyItMatters: "ಹಳೆಯ ಅನುಮತಿ ಇದ್ದರೂ ಕೆರೆ ಬಫರ್ ಒಳಗಿದ್ದರೆ ಕಟ್ಟಡ ತೆರವು ಅಪಾಯವಿದೆ.",
          loopholeExposed: "ಬೇಸಿಗೆಯಲ್ಲಿ ಕೆರೆ ಮುಚ್ಚಿ ಮಾರಾಟ",
          stateNote: {
            hyderabad: "lakes.hmda.gov.in ಜೊತೆಗೆ ನಮ್ಮ ಉಪಗ್ರಹ ನೀರಿನ ನಕ್ಷೆ ನೋಡಿ.",
            bengaluru: "ದಿಶಾಂಕ್ ಜೊತೆಗೆ 30 ಮೀ ಕೆರೆ / 50 ಮೀ ರಾಜಕಾಲುವೆ ನಿಯಮ ಪರಿಶೀಲಿಸಿ.",
            universal: "ನಗರದ ಮಾಸ್ಟರ್ ಪ್ಲಾನ್ ಮತ್ತು 1984–2024 ಉಪಗ್ರಹ ನೀರಿನ ಚಿತ್ರವನ್ನು ಹೋಲಿಸಿ ನೋಡಿ.",
          },
        },
        {
          id: "subdivision_sketch",
          title: "ದೊಡ್ಡ ಸರ್ವೇ ನಂಬರ್‌ನ ಭಾಗ ಖರೀದಿಸುತ್ತಿದ್ದರೆ ಅಧಿಕೃತ 11-E / ಲೇಔಟ್ ನಕ್ಷೆ ಇದೆಯೇ?",
          whyItMatters: "ಅಳತೆ ಇಲ್ಲದ ಭಾಗ ಖರೀದಿಸಿದರೆ ಗಡಿ ತಕರಾರು ಉಂಟಾಗುತ್ತದೆ.",
          loopholeExposed: "11-E ನಕ್ಷೆ / ಲೇಔಟ್ ಅನುಮತಿ ಕೊರತೆ",
          stateNote: {
            hyderabad: "HMDA/DTCP ಅನುಮತಿ ಸಂಖ್ಯೆ ಪರಿಶೀಲಿಸಿ; ಮೌಖಿಕ ಭರವಸೆ ನಂಬಬೇಡಿ.",
            bengaluru: "ಮೋಜಿನಿ V3 ಮೂಲಕ 11-E ಸ್ಕೆಚ್ ಮತ್ತು BDA/BMRDA ಅನುಮತಿ ಕೇಳಿ.",
            universal: "ಅಧಿಕೃತ ಅಳತೆ ನಕ್ಷೆ ಮತ್ತು RERA/ಟೌನ್ ಪ್ಲಾನಿಂಗ್ ಅನುಮತಿ ಸಂಖ್ಯೆಯನ್ನು ಕೇಳಿ.",
          },
        },
        {
          id: "escrow_agreement",
          title: "ವಾಪಸ್ ಪಡೆಯುವ ಷರತ್ತುಳ್ಳ ಒಪ್ಪಂದದೊಂದಿಗೆ ಬ್ಯಾಂಕ್ ಮೂಲಕವೇ ಅಡ್ವಾನ್ಸ್ ನೀಡುತ್ತಿದ್ದೀರಾ?",
          whyItMatters: "ನಗದು ನೀಡಿ ದಿನಾಂಕ ಬರೆದುಕೊಳ್ಳದಿದ್ದರೆ ಮಾರಾಟಗಾರರು ಹಣ ಹಿಂತಿರುಗಿಸದೆ ಸತಾಯಿಸುತ್ತಾರೆ.",
          loopholeExposed: "ನಗದು ಅಡ್ವಾನ್ಸ್ ಬಲೆ",
          stateNote: {
            hyderabad: "ನಗದು ಬೇಡ; ಸರ್ವೇ ನಂ., EC ಮತ್ತು 15 ದಿನದ ಮರುಪಾವತಿ ಷರತ್ತು ಬರೆಯಿಸಿ.",
            bengaluru: "RTC ಯಲ್ಲಿರುವ ಮಾಲೀಕರ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಮಾತ್ರ ಒಪ್ಪಂದದೊಂದಿಗೆ ಪಾವತಿಸಿ.",
            universal: "ದಾಖಲೆಯಲ್ಲಿರುವ ಮಾಲೀಕರ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಮಾತ್ರ ಲಿಖಿತ ಒಪ್ಪಂದದೊಂದಿಗೆ ಪಾವತಿಸಿ.",
          },
        },
      ],
    },
    watch: {
      title: "ಕೆರೆ ಒತ್ತುವರಿ ವರದಿ ಮಾಡಿ",
      subtitle:
        "ಯಾವುದೇ ವ್ಯಕ್ತಿಯ ಹೆಸರು ಹಾಕದೆ ಕೆರೆಯಲ್ಲಿ ಮಣ್ಣು ಸುರಿಯುವಿಕೆ ಅಥವಾ ಅಕ್ರಮ ನಿರ್ಮಾಣವನ್ನು ದಾಖಲಿಸಿ.",
      formTitle: "1. ಸಾರ್ವಜನಿಕ ಕೆರೆ ವರದಿ ಸಲ್ಲಿಸಿ",
      formSub: "ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಉಳಿಯುತ್ತದೆ; RWA ಅಥವಾ ಪತ್ರಕರ್ತರಿಗೆ ಕಳುಹಿಸಲು ಫೈಲ್ ಡೌన్‌ಲೋಡ್ ಮಾಡಬಹುದು.",
      lakeLabel: "ಕೆರೆಯ ಹೆಸರು",
      lakePlaceholder: "ಉದಾ. ಬೆಳ್ಳಂದೂರು ಕೆರೆ ಅಥವಾ ದುರ್ಗಮ್ ಚೆರುವು",
      areaLabel: "ವಾರ್ಡ್ ಅಥವಾ ಗುರುತು (ವ್ಯಕ್ತಿಗಳ ಹೆಸರು ಬೇಡ)",
      areaPlaceholder: "ಉದಾ. ಉತ್ತರ ರಾಜಕಾಲುವೆ ದ್ವಾರ",
      categoryLabel: "ನೀವು ಏನು ನೋಡಿದಿರಿ?",
      cat1: "ಕೆರೆ / ಬಫರ್ ವಲಯದಲ್ಲಿ ಕಟ್ಟಡ",
      cat2: "ಕೆರೆಯಲ್ಲಿ ಮಣ್ಣು ಅಥವಾ ಕಸ ಸುರಿಯುವಿಕೆ",
      cat3: "ರಾಜಕಾಲುವೆ / ನಾಲಾ ತಡೆ",
      noteLabel: "ಸಂಕ್ಷಿಪ್ತ ಮಾಹಿತಿ",
      notePlaceholder: "ಎಲ್ಲಿ ಮತ್ತು ಯಾವಾಗ ಕಂಡುಬಂತು ಎಂದು ಬರೆಯಿರಿ...",
      submitBtn: "ಸಾಕ್ಷ್ಯ ಪಟ್ಟಿಗೆ ಸೇರಿಸಿ",
      submitFeedback: "ಪಟ್ಟಿಗೆ ಸೇರಿಸಲಾಗಿದೆ. RWA ಗೆ ಕಳುಹಿಸಲು ಕೆಳಗಿನ ಸಾಕ್ಷ್ಯ ಪ್ಯಾಕೆಟ್ ಬಳಸಿ.",
      recentHeading: (city) => `${city} ನಲ್ಲಿ ಇತ್ತೀಚಿನ ವರದಿಗಳು`,
      recentSub: "ಮಾದರಿ ವರದಿಗಳ ಜೊತೆಗೆ ನೀವು ಸೇರಿಸಿದ ವರದಿಗಳು ಇಲ್ಲಿವೆ. ನೀವೇ ನೋಡಿದ್ದರೆ ಮಾತ್ರ ದೃಢೀಕರಿಸಿ.",
      confirmBtn: "ನಾನೂ ಇದನ್ನು ನೋಡಿದ್ದೇನೆ",
      confirmedThanks: "ನಿಮ್ಮ ಸ್ಥಳೀಯ ದೃಢೀಕರಣ ಸೇರಿಸಲಾಗಿದೆ.",
      statusSatellite: "ಉಪಗ್ರಹ ನೀರಿನೊಂದಿಗೆ ಹೊಂದಿದೆ",
      statusConfirmed: "ಇಬ್ಬರು+ ಸ್ಥಳೀಯರಿಂದ ದೃಢೀಕೃತ",
      statusNeedsCheck: "ಇನ್ನೊಂದು ಸ್ಥಳೀಯ ಪರಿಶೀಲನೆ ಬೇಕು",
      localChecksCount: (n) => `${n} ಸ್ಥಳೀಯ ಪರಿಶೀಲನೆ(ಗಳು)`,
      rulesHeading: "ಸುಳ್ಳು ದೂರುಗಳನ್ನು ತಡೆಯುವ 3 ನಿಯಮಗಳು",
      rule1Title: "1. 40 ವರ್ಷದ ಉಪಗ್ರಹ ಆಧಾರ",
      rule1Desc: "ಪ್ರತಿ ವರದಿಯನ್ನು 1984–2024 ನೀರಿನ ಚಿತ್ರಕ್ಕೆ ಹೋಲಿಸಲಾಗುತ್ತದೆ.",
      rule2Title: "2. ಖಾಸಗಿ ಹೆಸರುಗಳಿಲ್ಲ",
      rule2Desc: "ಕೆರೆ ಹೆಸರು ಮತ್ತು ಸರ್ವೇ ಸಂಖ್ಯೆ ಮಾತ್ರ—ಯಾರ ಹೆಸರನ್ನೂ ಪ್ರಕಟಿಸುವುದಿಲ್ಲ.",
      rule3Title: "3. ಇಬ್ಬರು ಸ್ಥಳೀಯರ ದೃಢೀಕರಣ",
      rule3Desc: "ಮತ್ತೊಬ್ಬ ಸ್ಥಳೀಯರು ದೃಢೀಕರಿಸುವವರೆಗೆ ವರದಿ ಬಾಕಿ ಎಂದು ತೋರಿಸಲಾಗುತ್ತದೆ.",
      exportSectionTitle: "ವಕೀಲರು, RWA & ಪತ್ರಕರ್ತರು ಇದನ್ನು ಹೇಗೆ ಬಳಸುತ್ತಾರೆ",
      exportSectionSub: "ಉಚಿತ Google Earth ಅಥವಾ ಸುದ್ದಿ ನಕ್ಷೆಯಲ್ಲಿ ತೆರೆಯಬಹುದಾದ ಸಾಕ್ಷ್ಯ ಪ್ಯಾಕೆಟ್ ಒಳಗೆ ಏನಿದೆ ನೋಡಿ.",
      samplePacketTitle: "ನಮೂನೆ ಸಾಕ್ಷ್ಯ ಪ್ಯಾಕೆಟ್ (ಖಾಸಗಿ ಮಾಹಿತಿ ಇಲ್ಲ)",
      downloadGeoJsonBtn: (count) => `${count} ಕೆರೆ ಗಡಿಗಳು`,
      downloadReportsBtn: "ಸಮುದಾಯ ವರದಿಗಳು",
      mapPickerLabel: "ನಕ್ಷೆಯಲ್ಲಿ ನಿಖರ ಸ್ಥಳ ಗುರುತಿಸಿ (ಅಥವಾ ಕೆರೆ ಆಯ್ಕೆಮಾಡಿ)",
      lakePresetPlaceholder: "ಗುರುತಿಸಿದ ಕೆರೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ…",
      pinnedSpotLabel: "ಗುರುತಿಸಿದ ಸ್ಥಳ:",
      resetReportsBtn: "ಸ್ಥಳೀಯ ವರದಿಗಳನ್ನು ಮರುಹೊಂದಿಸಿ",
      formatsExplained: "ಫಾರ್ಮ್ಯಾಟ್ ವಿವರಣೆ:",
      sampleMetaLine: (checks) =>
        `ಮೂಲ: EC JRC ನೀರು (1984–2024) + ${checks} ಸ್ಥಳೀಯ ಪರಿಶೀಲನೆಗಳು · ಖಾಸಗಿ ಹೆಸರುಗಳು: ಇಲ್ಲ`,
      sampleSummaries: {
        "WF-HYD-01":
          "ಈಶಾನ್ಯ ಅಂಚಿನಲ್ಲಿ ಹಳೆಯ JRC ಉಪಗ್ರಹ ಚಿತ್ರದಲ್ಲಿ ನೀರು ಕಂಡುಬಂದಿದ್ದು, ಈಗ ಹೊಸ ಮಣ್ಣು ಸುರಿದಿರುವುದು ಕಾಣುತ್ತಿದೆ.",
        "WF-HYD-02":
          "ಇಬ್ಬರು RWA ಸದಸ್ಯರು HMDA FTL ಗಡಿಯೊಂದಿಗೆ ಜಿಯೋಟ್ಯಾಗ್ ಫೋಟೋಗಳನ್ನು ಪರಿಶೀಲಿಸಿದ್ದಾರೆ.",
        "WF-BLR-01":
          "ಪ್ರಾಥಮಿಕ ರಾಜಕಾಲುವೆ 50 ಮೀ ವ್ಯಾಪ್ತಿಯಲ್ಲಿ ಒಳಹರಿವು ಕಾಲುವೆ ಕಿರಿದಾಗಿರುವುದು ಉಪಗ್ರಹ ಮತ್ತು ಸ್ಥಳೀಯ ಚಿತ್ರಗಳಲ್ಲಿ ಕಂಡಿದೆ.",
        "WF-BLR-02":
          "ಒಂದು ಸ್ಥಳೀಯ ಫೋಟೋ ಸಲ್ಲಿಕೆಯಾಗಿದೆ; KTCDA ಬಫರ್‌ಗಾಗಿ ಎರಡನೇ ಸ್ಥಳೀಯ ಪರಿಶೀಲನೆ ಬಾಕಿ ಇದೆ.",
      },
    },
  },

  hi: {
    brand: "GroundTruth",
    nav: {
      howItWorks: "हमारी कहानी",
      realTraps: "असली जाल",
      protectLakes: "झील बचाएँ",
      cta: "प्लॉट जाँचें",
    },
    terms: {
      ftlLabel: "FTL",
      ftlTip: "Full Tank Level: मानसून में झील के पूरे पानी की सीमा। इसके अंदर निर्माण अवैध है।",
      bufferLabel: "बफ़र ज़ोन",
      bufferTip: "झील किनारे से 9 से 30 मीटर तक की सुरक्षित पट्टी जहाँ पक्का निर्माण वर्जित है।",
      ecLabel: "एन्कम्ब्रन्स (EC)",
      ecTip: "सब-रजिस्ट्रार का रिकॉर्ड जो ज़मीन पर हुई पिछली बिक्री, लोन या कानूनी दावे दिखाता है।",
      rajakaluveLabel: "राजकालुवे",
      rajakaluveTip: "बेंगलुरु की झीलों को जोड़ने वाले मुख्य बरसाती नाले (15–50 मीटर बफ़र)।",
      kmlLabel: "KML (Google Earth)",
      kmlTip: "मुफ़्त Google Earth में सीधे खुलने वाली मैप फाइल—वकील या कोर्ट आसानी से देख सकते हैं।",
      geojsonLabel: "GeoJSON (ओपन मैप डेटा)",
      geojsonTip: "पत्रकारों और QGIS जैसे मुफ़्त मैप टूल्स के लिए खुला कोऑर्डिनेट फ़ॉर्मैट।",
    },
    cities: {
      hyderabad: { name: "हैदराबाद", state: "तेलंगाना" },
      bengaluru: { name: "बेंगलुरु", state: "कर्नाटक" },
      universal: { name: "भारत का कोई भी शहर", state: "अखिल भारत" },
    },
    home: {
      scenes: [
        {
          id: "lake",
          tabLabel: "01 झील किनारा, हैदराबाद",
          caption: "दुर्गम चेरुवु किनारा — सुरक्षित FTL पानी के बिल्कुल पास बनी इमारतें।",
        },
        {
          id: "drain",
          tabLabel: "02 झील भराव, बेंगलुरु",
          caption: "गर्मियों में झील की ज़मीन पर लाल मिट्टी डालकर प्लॉट बेचना।",
        },
        {
          id: "story",
          tabLabel: "03 ₹1 लाख कहानी",
          caption: "पोर्टल अपडेट हुए बिना पुराने कागज़ों पर भरोसा करके बयाना गँवाने वाला परिवार।",
        },
      ],
      headline: "₹1 लाख बयाना देने से पहले देखें कि ज़मीन का 40 साल का सच क्या है।",
      subhead:
        "ब्रोकर नए ब्रोशर और पुराने प्रिंटआउट दिखाते हैं। पैसे देने से पहले 40 साल की सैटेलाइट तस्वीरें और सरकारी पोर्टल रिकॉर्ड अपने ब्राउज़र में निजी रूप से जाँचें।",
      primaryCta: "प्लॉट जाँचें",
      secondaryCta: "अपना मौजूदा घर जाँचें",
      pledge: "MIT ओपन सोर्स · जनहित टूल · कोई ट्रैकिंग नहीं · डेटा आपके फ़ोन में रहता है",
      visualStoryHeading: "पिताजी के ₹1,00,000 गँवाने के बाद मैंने यह क्यों बनाया",
      visualStorySub: "हमारे परिवार के साथ सच में क्या हुआ—और मेरी सीख।",
      step1Title: "1. पिताजी को प्लॉट पसंद आया",
      step1Desc: "कागज़ देखकर उन्होंने ₹1,00,000 एडवांस दे दिया।",
      step2Title: "2. तीन महीने की भागदौड़",
      step2Desc: "रजिस्ट्री की तारीख के लिए लगातार पीछे भागते रहे।",
      step3Title: "3. पुराने कागज़, चुप पोर्टल",
      step3Desc: "कागज़ पुराने निकले, पोर्टल अपडेट नहीं था, पैसे वापस नहीं मिले।",
      step4Title: "4. मेरी सीख",
      step4Desc: "सच सरकारी रिकॉर्ड में मौजूद था—बस आम परिवारों को दिखता नहीं था।",
      pathsHeading: "आज आपको किस जाँच की ज़रूरत है?",
      pathBuyTitle: "प्लॉट का बयाना देने जा रहा हूँ",
      pathBuyDesc: "नकद देने से पहले 40 साल का पानी मैप और 6 आसान कागज़ जाँचें।",
      pathBuyCta: "प्लॉट जाँचें",
      pathOwnerTitle: "मौजूदा घर का जोखिम जाँचें",
      pathOwnerDesc: "देखें कि आपका घर झील सीमा और बफ़र ज़ोन से कितनी दूर है।",
      pathOwnerCta: "झील दूरी देखें",
      pathWatchTitle: "मोहल्ले की झील बचाएँ",
      pathWatchDesc: "किसी का नाम लिए बिना मिट्टी भराव या निर्माण दर्ज करें।",
      pathWatchCta: "रिपोर्ट दर्ज करें",
      casesHeading: "भारतीय शहरों के 3 असली जाल",
      casesSub: "हैदराबाद और बेंगलुरु में दर्ज असली घटनाएँ। लाइव मैप पर देखने के लिए क्लिक करें।",
      case1Title: "पुराने प्रिंट बनाम अन-अपडेटेड पोर्टल",
      case1Body: "भू भारती या कावेरी 2.0 में कोर्ट स्टे छिपे रहते हैं जबकि विक्रेता पुराने कागज़ दिखाता है।",
      case1Cta: "6 पेपर जाँच देखें",
      case2Title: "हैदराबाद में सूखी झीलों पर प्लॉट",
      case2Body: "गर्मियों में मिट्टी डालकर बिक्री होती है; बाद में HYDRAA 30m बफ़र में चिह्नित करता है।",
      case2Cta: "दुर्गम चेरुवु लाइव देखें",
      case3Title: "बेंगलुरु में राजकालुवे व बफ़र",
      case3Body: "दिशांक लाइन साफ दिखने पर भी 50m नाला बफ़र व कोर्ट आदेश छिपे रहते हैं।",
      case3Cta: "बेलंदूर लाइव देखें",
      commonsHeading: "खुला जनहित ढाँचा, व्यावसायिक पोर्टल नहीं",
      commonsBody:
        "कॉमर्शियल साइटें आपका नंबर एजेंटों को बेचती हैं। GroundTruth MIT-लाइसेंस प्राप्त जनहित सॉफ्टवेयर है ताकि परिवार, पत्रकार और RWA समूह सार्वजनिक रिकॉर्ड साथ मिलकर जाँच सकें।",
      footerLeft: "GroundTruth · वशिष्ठ परिकिपंडला · MIT ओपन सोर्स",
      footerRight: "डेटा: EC JRC (1984–2024) · OpenStreetMap · Esri · कानूनी सलाह नहीं",
    },
    check: {
      step1Label: "1. ज़मीन खोजें",
      step2Label: "2. पानी व बफ़र",
      step3Label: "3. कागज़ात जाँच",
      step1Title: "आप कौन-सा प्लॉट या घर जाँचना चाहते हैं?",
      step1Hint: "अपना शहर चुनें, इलाका या झील लिखें, या Google Maps पिन पेस्ट करें।",
      cityContextLabel: "यहाँ खोजें",
      searchPlaceholder: "जैसे: कोंडापुर, बेलंदूर, अमीनपुर या Google Maps लिंक",
      searchBtn: "जगह जाँचें",
      searching: "खोज रहा है...",
      previewLabel: "लाइव सैटेलाइट + 40 साल का पानी मैप प्रिव्यू",
      exampleCardsTitle: "या असली मैप देखने के लिए नीचे एक जगह चुनें",
      step2Title: "40 साल का सैटेलाइट पानी इतिहास और झील नियम",
      checkingPrefix: "जाँच रहे हैं:",
      tapPinHint: "मैप पर क्लिक करें या लाल पिन खींचें।",
      backToLocation: "लोकेशन बदलें",
      nearestLakeLabel: "सबसे नज़दीकी झील",
      distanceLabel: "सीमा से दूरी",
      nextToPapers: "आगे बढ़ें: विक्रेता के कागज़ जाँचें",
      verifyPortalPrefix: "सरकारी सर्वे नंबर यहाँ मिलाएँ:",
      waterToggle: "1984–2024 पुराना पानी दिखाएँ",
      satToggle: "सैटेलाइट",
      streetToggle: "सड़क मैप",
      legendLake: "चिह्नित झील सीमा (34 झीलें)",
      legendBuffer: "निर्माण-निषेध बफ़र घेरा",
      legendWater: "नीला = 1984–2024 में सैटेलाइट से दिखा पानी",
      riskHeadlines: {
        inside_ftl: "झील की सीमा (FTL) के अंदर",
        inside_buffer: "निषेधित बफ़र ज़ोन के अंदर",
        watch_zone: "झील के पास (पानी की परत देखें)",
        outside_mapped: "हमारी 34 चिह्नित झीलों के बाहर — नीला पानी देखें",
      },
      riskBodies: {
        inside_ftl: (lake) =>
          `यह पिन ${lake} की चिह्नित सीमा के अंदर है। यहाँ प्लॉट लेना भारी तोड़फोड़ और कानूनी जोखिम में डाल सकता है।`,
        inside_buffer: (lake, dist, buf) =>
          `यह पिन ${lake} के किनारे से ${dist} मी दूर है—यानी ${buf} मी नो-बिल्ड बफ़र के अंदर। सरकारी प्रमाण के बिना बयाना न दें।`,
        watch_zone: (lake, dist) =>
          `यह पिन ${lake} के किनारे से ${dist} मी दूर है। मैप पर नीले रंग का 1984–2024 पानी ज़रूर जाँचें।`,
        outside_mapped: (lake, dist, count) =>
          `यह पिन हमारी ${count} चिह्नित झीलों में सबसे पास ${lake} से ${dist} मी दूर है। फिर भी नीली पानी परत और सरकारी पोर्टल जाँचें।`,
      },
      step3Title: "बयाना देने से पहले ये 6 बातें जाँचें",
      step3Sub: "एक बार में एक सवाल। आपका डेटा सर्वर पर नहीं जाता।",
      checkCounter: (curr, total, state) => `जाँच ${curr} / ${total} · ${state}`,
      backToMap: "पानी मैप पर लौटें",
      stateActionLabel: (state) => `${state} जाँच:`,
      yesVerified: "हाँ, मैंने खुद पोर्टल देखा है",
      noFlag: "नहीं / सिर्फ विक्रेता का प्रिंट देखा",
      notYet: "अभी नहीं जाँचा",
      prevQ: "पिछला",
      nextQ: "अगला सवाल",
      seeVerdict: "नतीजा देखें",
      holdTitle: "अभी एडवांस पैसे न दें — रुकें",
      readyTitle: "प्राथमिक जाँच पूरी — स्वतंत्र वकील से सत्यापन कराएँ",
      verdictLocationPrefix: "लोकेशन:",
      verdictVerifiedPrefix: "सत्यापित जाँच:",
      verdictWarning: "रिकॉर्ड जाँचे बिना नकद देने की जल्दबाजी न करें।",
      copySummary: "परिवार / WhatsApp के लिए कॉपी करें",
      copied: "कॉपी हो गया",
      downloadReport: "सारांश डाउनलोड (.json)",
      downloadKml: "Google Earth फ़ाइल (.kml)",
      reviewAnswers: "जवाब फिर देखें",
      officialPortalsHeading: (state) => `सीधे जाँचने के लिए आधिकारिक ${state} पोर्टल`,
      portalWhatToCheck: {
        hmda_lakes: "झील ID, FTL अधिसूचना और संबंधित सर्वे नंबर मिलाएँ।",
        ts_bhu_bharati: "वर्तमान मालिक का नाम, रकबा और लंबित नामांतरण स्थिति जाँचें।",
        ts_igrs: "30 साल का EC निकालें और जाँचें कि सर्वे नंबर 22A निषिद्ध सूची में तो नहीं है।",
        ka_dishaank: "GPS बिंदु को सर्वे/हिस्सा सीमा से मिलाएँ (इसमें कोर्ट केस नहीं दिखते)।",
        ka_kaveri: "ऑनलाइन EC के साथ 2004 से पहले के कागज़ व कोर्ट आदेश SRO में जाँचें।",
        ka_bhoomi: "ताज़ा नामांतरण रजिस्टर (MR) और उप-विभाजन के लिए 11-E स्केच देखें।",
        ecourts_india: "स्थानीय जिला अदालत में लंबित दीवानी विवाद या स्टे ऑर्डर खोजें।",
        ngdr_india: "अपने राज्य के पोर्टल पर 30 साल का EC और लाइव रिकॉर्ड देखें।",
        wetlands_india: "अधिसूचित आर्द्रभूमि नियम और शहर के बफ़र नियम मिलाएँ।",
      },
      disclaimer: "GroundTruth केवल आपके ब्राउज़र में चलता है। यह वकील की सलाह का विकल्प नहीं है।",
      methodologyLink: "मैप विधि, डेटा सीमाएँ व सोर्स कोड (MIT)",
      plainMeaningPrefix: "सीधा मतलब:",
      universalRiskHeadline: "यूनिवर्सल 40-साल सैटेलाइट मोड",
      universalRiskBody: (count) =>
        `इस शहर की आधिकारिक FTL सीमाएँ अभी प्री-लोड नहीं हैं (अभी हैदराबाद व बेंगलुरु की ${count} झीलें लोड हैं)। मैप पर 1984–2024 का नीला पानी देखें—या नीचे अपने शहर की .geojson फ़ाइल ब्राउज़र में लोड करें।`,
      loadGeoJsonBtn: "शहर सीमा फ़ाइल लोड करें (.geojson)",
      customLayersLoaded: (n) => `${n} कस्टम सीमा लोड हुई`,
      clearGeoJsonBtn: "हटाएँ",
      flaggedWord: "चेतावनी",
      pendingWord: "बाकी",
      scanner: {
        toggleLabel: "वैकल्पिक: अपने ब्राउज़र में EC या डीड टेक्स्ट स्थानीय रूप से स्कैन करें",
        hint: "ऑनलाइन EC टेक्स्ट पेस्ट करें या .txt/.csv चुनें। कोई डेटा आपके फ़ोन से बाहर नहीं जाता।",
        placeholder: "तारीखें, 22A, कोर्ट स्टे या GPA नोट्स यहाँ पेस्ट करके जाँचें...",
        loadSampleBtn: "नमूना जोखिमभरा EC आज़माएँ",
        uploadFileBtn: ".txt / .csv चुनें",
        clearBtn: "साफ़ करें",
        cleanMsg: "इस टेक्स्ट में सामान्य चेतावनी शब्द नहीं मिले—फिर भी लाइव SRO और कोर्ट रिकॉर्ड जाँचें।",
        yearsSpanPrefix: "मिले हुए वर्ष:",
      },
      questions: [
        {
          id: "live_portal_date",
          title: "क्या आपने आज खुद लाइव सरकारी पोर्टल देखा है (पुराना प्रिंट नहीं)?",
          whyItMatters: "ब्रोकर पुराने प्रिंट दिखाते हैं जबकि लाइव पोर्टल अपडेट नहीं हुआ होता।",
          loopholeExposed: "पुराने कागज़ बनाम पोर्टल देरी",
          stateNote: {
            hyderabad: "₹10,000 टोकन देने से पहले भी विक्रेता के सामने भू भारती लाइव देखें।",
            bengaluru: "आज ही सर्वे/हिस्सा नंबर से ताज़ा भूमि RTC निकालें।",
            universal: "अपने राज्य के लाइव राजस्व पोर्टल (भुलेख/महाभुलेख आदि) पर आज की स्थिति देखें।",
          },
        },
        {
          id: "thirty_year_ec",
          title: "क्या आपने 30 साल का EC और पुराने SRO रिकॉर्ड देखे हैं?",
          whyItMatters: "ऑनलाइन EC में पुराने गिरवी या दोहरी रजिस्ट्री छूट सकती है।",
          loopholeExposed: "ऑनलाइन EC गैप व डबल रजिस्ट्री",
          stateNote: {
            hyderabad: "IGRS तेलंगाना पर Form 15/16 EC जाँचें।",
            bengaluru: "2004 से पहले के कागज़ों के लिए कावेरी 2.0 के साथ SRO दफ़्तर में जाँचें।",
            universal: "लगातार 30 साल का EC लें और डिजिटाइज़ेशन से पहले के SRO रजिस्टर भी जाँचें।",
          },
        },
        {
          id: "court_and_prohibited",
          title: "क्या आपने सिविल कोर्ट विवाद और निषिद्ध संपत्ति (22A) सूची अलग से जाँची है?",
          whyItMatters: "रजिस्ट्रेशन सॉफ्टवेयर में सिविल कोर्ट स्टे अपने आप नहीं दिखते।",
          loopholeExposed: "छिपे कोर्ट स्टे व 22A प्रतिबंध",
          stateNote: {
            hyderabad: "IGRS 22A सूची और eCourts में सर्वे नंबर से केस खोजें।",
            bengaluru: "eCourts अलग से जाँचें—कावेरी 2.0 में कोर्ट आदेश अपने आप नहीं जुड़ते।",
            universal: "eCourts India पर जिला केस और राज्य निषिद्ध भूमि सूची अलग से जाँचें।",
          },
        },
        {
          id: "ftl_water_history",
          title: "क्या आपने आधिकारिक झील FTL नक्शा और 40 साल का सैटेलाइट पानी दोनों देखे हैं?",
          whyItMatters: "पुरानी अनुमति के बाद भी झील बफ़र में निर्माण टूट सकता है।",
          loopholeExposed: "सूखी झील भरकर प्लॉट बेचना",
          stateNote: {
            hyderabad: "lakes.hmda.gov.in के साथ हमारा सैटेलाइट मैप देखें।",
            bengaluru: "दिशांक के साथ 30 मी झील / 50 मी राजकालुवे नियम मिलाएँ।",
            universal: "शहर के मास्टर प्लान और 1984–2024 के नीले सैटेलाइट पानी से मिलान करें।",
          },
        },
        {
          id: "subdivision_sketch",
          title: "अगर बड़े सर्वे नंबर का हिस्सा खरीद रहे हैं, तो क्या आधिकारिक 11-E / लेआउट स्केच है?",
          whyItMatters: "बिना मापे हिस्से में सीमा विवाद होता है और रजिस्ट्री अटक जाती है।",
          loopholeExposed: "11-E स्केच / लेआउट स्वीकृति की कमी",
          stateNote: {
            hyderabad: "HMDA/DTCP लेआउट नंबर जाँचें; ग्राम पंचायत की मौखिक बातों पर न जाएँ।",
            bengaluru: "मोजिनी V3 से 11-E स्केच और BDA/BMRDA मंजूरी ज़रूर माँगें।",
            universal: "आधिकारिक सर्वे स्केच और RERA / टाउन प्लानिंग स्वीकृति नंबर ज़रूर माँगें।",
          },
        },
        {
          id: "escrow_agreement",
          title: "क्या आप रिफंड शर्त वाले लिखित एग्रीमेंट पर बैंक ट्रांसफर से ही बयाना दे रहे हैं?",
          whyItMatters: "बिना लिखित तारीख नकद देने पर विक्रेता पैसे रोक लेते हैं।",
          loopholeExposed: "नकद बयाना जाल",
          stateNote: {
            hyderabad: "नकद बयाना न दें; सर्वे नं., EC और 15-दिन रिफंड शर्त लिखवाएँ।",
            bengaluru: "केवल RTC मालिक के बैंक खाते में लिखित एग्रीमेंट के साथ भुगतान करें।",
            universal: "केवल सरकारी रिकॉर्ड में दर्ज मालिक के बैंक खाते में लिखित एग्रीमेंट से भुगतान करें।",
          },
        },
      ],
    },
    watch: {
      title: "झील भराव या अतिक्रमण रिपोर्ट करें",
      subtitle:
        "बिना किसी निजी व्यक्ति का नाम लिखे झील में मिट्टी भराव या निर्माण दर्ज करें और RWA व पत्रकारों के साथ साझा करें।",
      formTitle: "1. सार्वजनिक झील रिपोर्ट जोड़ें",
      formSub: "आपके ब्राउज़र में सहेजी जाती है—तुरंत शेयर करने लायक प्रमाण कार्ड बनता है।",
      lakeLabel: "झील का नाम",
      lakePlaceholder: "जैसे: दुर्गम चेरुवु या बेलंदूर झील",
      areaLabel: "वार्ड या पहचान (निजी नाम नहीं)",
      areaPlaceholder: "जैसे: उत्तरी नाला मुहाना / कोंडापुर छोर",
      categoryLabel: "आपने क्या देखा?",
      cat1: "झील / बफ़र ज़ोन में निर्माण",
      cat2: "झील में मिट्टी या मलबा डालना",
      cat3: "नाला / राजकालुवे का रास्ता रोकना",
      noteLabel: "संक्षिप्त तथ्य",
      notePlaceholder: "कहाँ और कब बदलाव देखा, संक्षेप में लिखें...",
      submitBtn: "रिपोर्ट सहेजें",
      submitFeedback: "बगल की सामुदायिक सूची में जुड़ गया। नीचे से प्रमाण पैकेट डाउनलोड करें।",
      recentHeading: (city) => `${city} की हालिया रिपोर्ट`,
      recentSub: "इसमें नमूना प्रोटोटाइप रिपोर्ट व आपकी जोड़ी रिपोर्ट शामिल हैं। खुद देखा हो तभी पुष्टि करें।",
      confirmBtn: "मैंने भी यह देखा है",
      confirmedThanks: "आपकी स्थानीय पुष्टि जुड़ गई।",
      statusSatellite: "सैटेलाइट पानी से मेल",
      statusConfirmed: "2+ स्थानीय लोगों द्वारा पुष्ट",
      statusNeedsCheck: "1 और स्थानीय पुष्टि बाकी",
      localChecksCount: (n) => `${n} स्थानीय पुष्टि`,
      rulesHeading: "झूठी शिकायतें रोकने के 3 आसान नियम",
      rule1Title: "1. 40 साल का सैटेलाइट सबूत",
      rule1Desc: "हर रिपोर्ट को 1984–2024 पानी के रिकॉर्ड से मिलाया जाता है।",
      rule2Title: "2. कोई निजी नाम नहीं",
      rule2Desc: "केवल झील का नाम और सर्वे नंबर—किसी व्यक्ति का नाम नहीं।",
      rule3Title: "3. दो स्थानीय लोगों की पुष्टि",
      rule3Desc: "जब तक दूसरा स्थानीय निवासी पुष्टि न करे, रिपोर्ट बकाया रहती है।",
      exportSectionTitle: "वकील, RWA और पत्रकार इसका उपयोग कैसे करते हैं",
      exportSectionSub: "यह ओपन प्रमाण पैकेट मुफ़्त Google Earth या न्यूज़ मैप टूल में सीधे खुलता है।",
      samplePacketTitle: "नमूना प्रमाण पैकेट (कोई निजी डेटा नहीं)",
      downloadGeoJsonBtn: (count) => `${count} झील सीमाएँ डाउनलोड`,
      downloadReportsBtn: "सामुदायिक रिपोर्ट डाउनलोड",
      mapPickerLabel: "मैप पर सही जगह पिन करें (या झील चुनें)",
      lakePresetPlaceholder: "चिह्नित झील चुनें…",
      pinnedSpotLabel: "पिन की गई जगह:",
      resetReportsBtn: "स्थानीय रिपोर्ट रीसेट करें",
      formatsExplained: "फ़ॉर्मैट समझें:",
      sampleMetaLine: (checks) =>
        `स्रोत: EC JRC पानी (1984–2024) + ${checks} स्थानीय पुष्टि · कोई निजी नाम नहीं`,
      sampleSummaries: {
        "WF-HYD-01":
          "उत्तर-पूर्वी किनारे पर पुराने JRC उपग्रह डेटा में मौसमी पानी दिखा है जहाँ अब नई मिट्टी भरी दिख रही है।",
        "WF-HYD-02":
          "2 स्थानीय RWA सदस्यों ने HMDA FTL सीमा से जियोटैग फ़ोटो का मिलान किया है।",
        "WF-BLR-01":
          "मुख्य राजकालुवे की 50 मीटर सीमा के भीतर नाला संकरा होता दिख रहा है—उपग्रह और स्थानीय फ़ोटो में स्पष्ट।",
        "WF-BLR-02":
          "एक स्थानीय फ़ोटो दर्ज हुई है; KTCDA बफ़र मिलान के लिए दूसरी स्थानीय पुष्टि बाकी है।",
      },
    },
  },
};
