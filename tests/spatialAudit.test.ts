import { describe, expect, it } from "vitest";
import {
  LAKES_COLLECTION,
  buildAuditKML,
  buildLakeBuffersGeoJSON,
  parseCoordinatesInput,
  runSpatialAudit,
} from "@/lib/spatialAudit";
import { searchLocations } from "@/lib/geocode";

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
