# GroundTruth — Citizen Wetland & Land-Title Transparency Toolkit

**GroundTruth** is a free, open-source, zero-PII civic audit toolkit designed to eliminate the information asymmetry behind two widespread urban crises in India and the Global South:

1. **Urban Lake / Full Tank Level (FTL) Encroachment & Demolitions:** Builders and brokers selling plots inside notified lakebeds, FTL zones, and stormwater drain buffers (*nalas* / *rajakaluves*) that later face demolition.
2. **Portal-Lag & Outdated-Paper Advance Scams:** Fraudsters collecting lakhs in advance money using old printed land documents while state registration/mutation portals are unupdated, missing civil court stays, or showing indexing gaps.

> **Disclaimer:** GroundTruth is an open-source spatial and due-diligence aid built over public Earth-observation and open mapping layers. It is **not** a substitute for certified Sub-Registrar Office (SRO) records or formal legal title verification.

---

## Core Capabilities (v0.1 Working Prototype)

- **Story-First Multilingual Interface (`English | తెలుగు | ಕನ್ನಡ | हिन्दी`):** Guides families in plain language with contextual hover/tap tooltips for technical terms (`FTL`, `Buffer Zone`, `EC`, `Rajakaluve`, `KML`, `GeoJSON`).
- **Spatial & 40-Year Water History Audit (`MapLibre GL JS` + `Turf.js` + `EC JRC`):**
  - Renders **34 real OpenStreetMap lake perimeters** across **Hyderabad (Telangana)** and **Bengaluru (Karnataka)** alongside statutory **no-build buffer rings**.
  - Overlays **European Commission JRC Global Surface Water (1984–2024)** raster occurrence tiles directly onto Esri satellite imagery.
  - Supports **area/colony search** (`/api/geocode`), pasted Google Maps links or coordinates, and pin-drop distance calculation in meters.
- **"Before You Hand Over Money" 6-Step Advance Audit:**
  - Single-question-at-a-time workflow covering documented loopholes in **Telangana (`Bhu Bharati`, `IGRS 22A`, `HMDA Lakes`)** and **Karnataka (`Kaveri 2.0` civil-court gap, `Dishaank`, `Bhoomi`, `Mojini 11-E`)**, running **100% client-side** with WhatsApp summary copy and JSON export.
- **Protect Local Lakes (`/watch`):**
  - Citizen observation form + contextual city feed + 3 anti-defamation safeguards + open **GeoJSON** evidence exports.

---

## Local Development & Deployment

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Runs 100% client-side (`output: "export"`) with zero backend server, ready for GitHub Pages.

- **Repository:** [github.com/vashishtaparikipandla/Groundtruth](https://github.com/vashishtaparikipandla/Groundtruth)
- **Live Site (GitHub Pages):** [vashishtaparikipandla.github.io/Groundtruth](https://vashishtaparikipandla.github.io/Groundtruth/)

## License

MIT License — built to be forked by civic coalitions, RWAs, legal-aid clinics, and investigative newsrooms.
