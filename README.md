# GroundTruth — Citizen Wetland & Land-Title Transparency Toolkit

**GroundTruth** is an open-source (MIT), zero-backend, zero-PII civic audit toolkit designed to eliminate the information asymmetry behind two widespread urban crises in India and the Global South:

1. **Urban Lake / Full Tank Level (FTL) Encroachment & Demolitions:** Builders and sellers marketing plots inside notified lakebeds, FTL zones, and stormwater drain buffers (*nalas* / *rajakaluves*) that later face demolition.
2. **Portal-Lag & Outdated-Paper Advance Scams:** Collecting lakhs in advance money using old printed land documents while state registration/mutation portals remain unupdated, missing civil court stays, or showing indexing gaps.

> **Disclaimer:** GroundTruth is an open-source spatial and due-diligence aid built over public Earth-observation and open mapping layers. It runs **100% client-side in your browser** and is **not** a substitute for certified Sub-Registrar Office (SRO) records or formal legal title verification.

---

## Core Capabilities (v0.1 Civic Prototype)

- **Story-First Multilingual Interface (`English | తెలుగు | ಕನ್ನಡ | हिन्दी`):** Guides families in plain language with contextual hover/tap tooltips for technical terms (`FTL`, `Buffer Zone`, `EC`, `Rajakaluve`, `KML`, `GeoJSON`).
- **Spatial & 40-Year Water History Audit (`MapLibre GL JS` + `Turf.js` + `EC JRC`):**
  - Renders **34 OpenStreetMap lake perimeters** across **Hyderabad (Telangana)** and **Bengaluru (Karnataka)** alongside statutory **no-build buffer rings**, **plus** automatic **Universal Pan-India 40-Year Satellite Mode** (`Pallikaranai Marsh, Chennai`, `Powai Lake, Mumbai`, `Pashan Lake, Pune`, or any searched Indian city) and a **client-side `.geojson` custom watershed loader** so civic groups in any town can test local boundaries in the browser.
  - Overlays **European Commission JRC Global Surface Water (1984–2024)** raster occurrence tiles directly onto Esri satellite imagery.
  - Supports **client-side area/lake search** (`Nominatim` CORS + local lake index), pasted Google Maps links or coordinates, and pin-drop distance calculation in meters.
- **"Before You Hand Over Money" 6-Step Advance Audit + Local Paper/EC Red-Flag Scanner:**
  - Single-question-at-a-time workflow covering documented loopholes in **Telangana (`Bhu Bharati`, `IGRS 22A`, `HMDA Lakes`)**, **Karnataka (`Kaveri 2.0` civil-court gap, `Dishaank`, `Bhoomi`, `Mojini 11-E`)**, and Pan-India state registries, paired with a **zero-upload EC/deed text scanner** flagging outdated years, short EC spans, `22A`, `FTL`, `GPA`, and court stays (`src/lib/documentScanner.ts`), WhatsApp summary copy, and **`.json` + `.kml` (Google Earth)** exports.
- **Protect Local Lakes (`/watch`):**
  - Interactive lake map picker + observation form persisted locally in browser storage (`localStorage`), contextual city feed, 3 anti-defamation safeguards, and open **GeoJSON** evidence downloads.

---

## Spatial Methodology & Known Limitations

- **Why OpenStreetMap + EC JRC together?** In v0.1, the **34 lake outlines** come from OpenStreetMap polygons (`src/data/lakes.json`), while the **blue water-memory layer** comes from the European Commission JRC Global Surface Water dataset (`1984–2024`). Because OpenStreetMap outlines can lag legal boundaries where dry-season filling has already shrunk a shoreline, GroundTruth deliberately pairs current outlines with 40-year satellite inundation history and always instructs users to cross-check official FTL sketches (`lakes.hmda.gov.in` / Karnataka `Dishaank`).
- **Distance & buffer calculation (`src/lib/spatialAudit.ts`):** Uses `@turf/turf` (`booleanPointInPolygon` + `pointToLineDistance` against `polygonToLine` edges) to classify pins into `inside_ftl`, `inside_buffer` (30 m / 9 m depending on lake perimeter rules), `watch_zone` (≤ 300 m), or `outside_mapped`.
- **v0.1 Scope & Roadmap:** Official government notified FTL shapefile ingestion, stormwater drain (*rajakaluve*) centerlines, client-side OCR (`Tesseract.js`) for regional-language Encumbrance Certificates, and federated RWA/newsroom corroboration storage are the core Mozilla Fellowship roadmap deliverables.

---

## Local Development, Testing & Deployment

```bash
npm install
npm test        # Vitest spatial & coordinate unit suite
npm run lint    # ESLint verification
npm run dev     # http://localhost:3000
```

Runs 100% client-side (`output: "export"`) with zero backend server, ready for GitHub Pages (`NEXT_PUBLIC_BASE_PATH=/Groundtruth npm run build`).

- **Repository:** [github.com/vashishtaparikipandla/Groundtruth](https://github.com/vashishtaparikipandla/Groundtruth)
- **Live Site (GitHub Pages):** [vashishtaparikipandla.github.io/Groundtruth](https://vashishtaparikipandla.github.io/Groundtruth/)

## License

MIT License — built to be forked by civic coalitions, RWAs, legal-aid clinics, and investigative newsrooms.
