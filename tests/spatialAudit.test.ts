import { describe, expect, it } from "vitest";
import {
  LAKES_COLLECTION,
  buildAuditKML,
  buildLakeBuffersGeoJSON,
  detectAuditRegion,
  parseCoordinatesInput,
  parseCustomGeoJSON,
  runSpatialAudit,
} from "@/lib/spatialAudit";
import { searchLocations } from "@/lib/geocode";
import { SAMPLE_RISKY_EC_TEXT, scanDocumentTextLocally } from "@/lib/documentScanner";

describe("parseCoordinatesInput", () => {
  it("parses plain decimal coordinates", () => {
    expect(parseCoordinatesInput("17.4295, 78.3879")).toEqual({
      lat: 17.4295,
      lon: 78.3879,
    });
  });

  it("parses Google Maps @lat,lon links", () => {
    const parsed = parseCoordinatesInput(
      "https://www.google.com/maps/place/Durgam+Cheruvu/@17.4295,78.3879,16z"
    );
    expect(parsed).toEqual({ lat: 17.4295, lon: 78.3879 });
  });

  it("rejects out-of-range coordinates or plain text", () => {
    expect(parseCoordinatesInput("Kondapur Hyderabad")).toBeNull();
    expect(parseCoordinatesInput("120.5, 78.3879")).toBeNull();
  });
});

describe("detectAuditRegion & custom GeoJSON", () => {
  it("detects hyderabad, bengaluru, and universal cities accurately", () => {
    expect(detectAuditRegion(78.3879, 17.4295)).toBe("hyderabad");
    expect(detectAuditRegion(77.6695, 12.9369)).toBe("bengaluru");
    expect(detectAuditRegion(80.2116, 12.9367)).toBe("universal"); // Chennai
    expect(detectAuditRegion(72.905, 19.1264)).toBe("universal"); // Mumbai
  });

  it("parses a user-loaded city GeoJSON boundary and audits pins inside it", () => {
    const chennaiWetland = JSON.stringify({
      type: "FeatureCollection",
      features: [
        {
          type: "Feature",
          properties: { name: "Pallikaranai Marsh Test", city: "Chennai", bufferMeters: 30 },
          geometry: {
            type: "Polygon",
            coordinates: [
              [
                [80.2, 12.93],
                [80.22, 12.93],
                [80.22, 12.95],
                [80.2, 12.95],
                [80.2, 12.93],
              ],
            ],
          },
        },
      ],
    });
    const parsed = parseCustomGeoJSON(chennaiWetland);
    expect(parsed.error).toBeUndefined();
    expect(parsed.features.length).toBe(1);

    const res = runSpatialAudit(80.21, 12.94, parsed.features);
    expect(res.riskLevel).toBe("inside_ftl");
    expect(res.nearestLake?.name).toBe("Pallikaranai Marsh Test");
    expect(res.customLakeCount).toBe(1);
  });

  it("handles invalid GeoJSON safely", () => {
    const res = parseCustomGeoJSON("{ bad json");
    expect(res.features).toEqual([]);
    expect(res.error).toBeDefined();
  });
});

describe("runSpatialAudit", () => {
  it("contains 34 mapped lakes across Hyderabad and Bengaluru", () => {
    expect(LAKES_COLLECTION.features.length).toBe(34);
    const buffers = buildLakeBuffersGeoJSON();
    expect(buffers.features.length).toBe(34);
  });

  it("flags Durgam Cheruvu shoreline point inside FTL or buffer rather than safe outside", () => {
    const res = runSpatialAudit(78.3879, 17.4295);
    expect(res.nearestLake?.name).toContain("Durgam");
    expect(["inside_ftl", "inside_buffer"]).toContain(res.riskLevel);
    expect(res.distanceMeters).not.toBeNull();
  });

  it("flags a location far from all mapped lakes as outside_mapped with nearest lake context", () => {
    const res = runSpatialAudit(77.0, 13.5);
    expect(res.riskLevel).toBe("outside_mapped");
    expect(res.mappedLakeCount).toBe(34);
    expect(res.distanceMeters).toBeGreaterThan(300);
  });

  it("exports valid Zero-PII KML XML", () => {
    const res = runSpatialAudit(77.6695, 12.9369);
    const kml = buildAuditKML(res);
    expect(kml).toContain("<kml xmlns=\"http://www.opengis.net/kml/2.2\">");
    expect(kml).toContain("GroundTruth Spatial Audit Packet");
    expect(kml).toContain("77.6695,12.9369,0");
  });
});

describe("scanDocumentTextLocally", () => {
  it("detects outdated date, short EC span, 22A, FTL, GPA, and NIL keywords", () => {
    const scan = scanDocumentTextLocally(SAMPLE_RISKY_EC_TEXT, 2026);
    expect(scan.riskSummary).toBe("high");
    expect(scan.latestYear).toBe(2022);
    expect(scan.spanYears).toBe(6);
    const ids = scan.findings.map((f) => f.id);
    expect(ids).toContain("outdated_date");
    expect(ids).toContain("short_ec_window");
    expect(ids).toContain("prohibited_22a");
    expect(ids).toContain("water_buffer");
    expect(ids).toContain("informal_transfer");
    expect(ids).toContain("nil_ec");
  });

  it("returns clean when a recent 30+ year clean text has no red flags", () => {
    const scan = scanDocumentTextLocally(
      "Certified Encumbrance Search from 1995 to 2026 verified directly at SRO with HMDA final approval.",
      2026
    );
    expect(scan.riskSummary).toBe("clean");
    expect(scan.findings).toEqual([]);
  });
});

describe("searchLocations", () => {
  it("returns local matches immediately without needing remote network", async () => {
    const matches = await searchLocations("Kondapur");
    expect(matches.length).toBeGreaterThan(0);
    expect(matches[0].label).toContain("Kondapur");
  });

  it("returns empty list for single-character inputs", async () => {
    expect(await searchLocations("a")).toEqual([]);
  });
});
