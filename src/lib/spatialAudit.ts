import {
  booleanPointInPolygon,
  buffer,
  centerOfMass,
  distance,
  lineString,
  point,
  pointToLineDistance,
  polygonToLine,
} from "@turf/turf";
import type {
  Feature,
  FeatureCollection,
  LineString,
  MultiLineString,
  MultiPolygon,
  Point,
  Polygon,
} from "geojson";
import lakesRaw from "@/data/lakes.json";

export interface LakeProperties {
  id: string;
  name: string;
  city: string;
  state: string;
  rule: string;
  bufferMeters: number;
  lat: number;
  lon: number;
  osmId?: number;
  source: string;
}

export type LakeFeature = Feature<Polygon | MultiPolygon, LakeProperties>;

export const LAKES_COLLECTION = lakesRaw as unknown as FeatureCollection<
  Polygon | MultiPolygon,
  LakeProperties
>;

export type SpatialRiskLevel = "inside_ftl" | "inside_buffer" | "watch_zone" | "outside_mapped";
export type AuditRegionId = "hyderabad" | "bengaluru" | "universal";

export interface SpatialAuditResult {
  lon: number;
  lat: number;
  regionDetected: AuditRegionId;
  riskLevel: SpatialRiskLevel;
  nearestLake: LakeProperties | null;
  distanceMeters: number | null;
  bufferMeters: number;
  mappedLakeCount: number;
  customLakeCount: number;
  statutoryRule: string;
}

const HYD_ANCHOR = point([78.44, 17.435]);
const BLR_ANCHOR = point([77.63, 12.96]);

/**
 * Classifies whether a coordinate sits inside the Hyderabad (~65 km) or Bengaluru (~65 km)
 * pilot zones, or anywhere else globally ("universal" 40-year satellite mode).
 */
export function detectAuditRegion(lon: number, lat: number): AuditRegionId {
  const pt = point([lon, lat]);
  const dHyd = distance(pt, HYD_ANCHOR, { units: "kilometers" });
  if (dHyd <= 65) return "hyderabad";
  const dBlr = distance(pt, BLR_ANCHOR, { units: "kilometers" });
  if (dBlr <= 65) return "bengaluru";
  return "universal";
}

/**
 * Parses a user-supplied GeoJSON waterbody/watershed file completely client-side so
 * RWA volunteers and civic researchers in any city can test local boundaries.
 */
export function parseCustomGeoJSON(rawText: string): { features: LakeFeature[]; error?: string } {
  try {
    const parsed = JSON.parse(rawText) as {
      type?: string;
      features?: unknown[];
      geometry?: { type?: string; coordinates?: unknown };
      properties?: Record<string, unknown>;
    };

    const rawFeatures: Array<{
      geometry?: { type?: string; coordinates?: unknown };
      properties?: Record<string, unknown>;
    }> = [];

    if (parsed.type === "FeatureCollection" && Array.isArray(parsed.features)) {
      for (const item of parsed.features) {
        if (item && typeof item === "object") {
          rawFeatures.push(item as { geometry?: { type?: string; coordinates?: unknown }; properties?: Record<string, unknown> });
        }
      }
    } else if (parsed.type === "Feature" && parsed.geometry) {
      rawFeatures.push(parsed);
    } else if (parsed.type === "Polygon" || parsed.type === "MultiPolygon") {
      rawFeatures.push({ geometry: parsed as { type: string; coordinates: unknown }, properties: {} });
    } else {
      return { features: [], error: "Unsupported GeoJSON root type." };
    }

    const valid: LakeFeature[] = [];
    for (let idx = 0; idx < rawFeatures.length; idx++) {
      const f = rawFeatures[idx];
      if (
        !f.geometry ||
        (f.geometry.type !== "Polygon" && f.geometry.type !== "MultiPolygon") ||
        !f.geometry.coordinates
      ) {
        continue;
      }

      const props = f.properties ?? {};
      const rawName =
        (typeof props.name === "string" && props.name) ||
        (typeof props.LAKE_NAME === "string" && props.LAKE_NAME) ||
        (typeof props.title === "string" && props.title) ||
        `Custom Boundary #${valid.length + 1}`;
      const rawBuf =
        typeof props.bufferMeters === "number" && props.bufferMeters > 0
          ? props.bufferMeters
          : 30;

      const geomFeature = {
        type: "Feature" as const,
        geometry: f.geometry as Polygon | MultiPolygon,
        properties: {},
      };
      const com = centerOfMass(geomFeature);
      const [lon, lat] = com.geometry.coordinates;

      valid.push({
        type: "Feature",
        geometry: f.geometry as Polygon | MultiPolygon,
        properties: {
          id: `custom-${idx + 1}`,
          name: rawName,
          city: typeof props.city === "string" ? props.city : "Custom City",
          state: typeof props.state === "string" ? props.state : "User Layer",
          rule:
            typeof props.rule === "string"
              ? props.rule
              : "User-loaded local boundary (default 30 m buffer)",
          bufferMeters: rawBuf,
          lat: Number(lat.toFixed(5)),
          lon: Number(lon.toFixed(5)),
          source: "User-Loaded GeoJSON",
        },
      });
    }

    if (valid.length === 0) {
      return { features: [], error: "No Polygon or MultiPolygon boundaries found in file." };
    }

    return { features: valid };
  } catch {
    return { features: [], error: "Invalid JSON file." };
  }
}

/**
 * Parse either "17.4295, 78.3879" or Google Maps URLs containing @lat,lon or q=lat,lon.
 */
export function parseCoordinatesInput(raw: string): { lat: number; lon: number } | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  const match = trimmed.match(/(?:^|[^\d.])(-?\d{1,3}\.\d+)\s*,\s*(-?\d{1,3}\.\d+)/);
  if (!match) return null;

  const lat = Number.parseFloat(match[1]);
  const lon = Number.parseFloat(match[2]);
  if (Number.isNaN(lat) || Number.isNaN(lon)) return null;
  if (lat < -90 || lat > 90 || lon < -180 || lon > 180) return null;
  return { lat, lon };
}

function minDistanceToLineFeatureKm(
  pt: Feature<Point>,
  f: Feature<LineString | MultiLineString>
): number {
  if (f.geometry.type === "LineString") {
    return pointToLineDistance(pt, f as Feature<LineString>, { units: "kilometers" });
  }
  let minKm = Number.POSITIVE_INFINITY;
  for (const coords of f.geometry.coordinates) {
    const d = pointToLineDistance(pt, lineString(coords), { units: "kilometers" });
    if (d < minKm) minKm = d;
  }
  return minKm;
}

function distanceToBoundaryMeters(lon: number, lat: number, feature: LakeFeature): number {
  const pt = point([lon, lat]);
  const line = polygonToLine(feature);
  if (line.type === "FeatureCollection") {
    let minKm = Number.POSITIVE_INFINITY;
    for (const f of line.features) {
      const d = minDistanceToLineFeatureKm(pt, f as Feature<LineString | MultiLineString>);
      if (d < minKm) minKm = d;
    }
    return Math.round(minKm * 1000);
  }
  const km = minDistanceToLineFeatureKm(pt, line as Feature<LineString | MultiLineString>);
  return Math.round(km * 1000);
}

export function runSpatialAudit(
  lon: number,
  lat: number,
  extraLakes: LakeFeature[] = []
): SpatialAuditResult {
  const pt = point([lon, lat]);
  const allLakes = [...LAKES_COLLECTION.features, ...extraLakes];
  const mappedLakeCount = allLakes.length;
  const customLakeCount = extraLakes.length;
  const regionDetected = detectAuditRegion(lon, lat);
  let nearest: LakeFeature | null = null;
  let minDistance = Number.POSITIVE_INFINITY;

  for (const lake of allLakes) {
    if (booleanPointInPolygon(pt, lake)) {
      return {
        lon,
        lat,
        regionDetected,
        riskLevel: "inside_ftl",
        nearestLake: lake.properties,
        distanceMeters: 0,
        bufferMeters: lake.properties.bufferMeters || 30,
        mappedLakeCount,
        customLakeCount,
        statutoryRule: lake.properties.rule,
      };
    }

    const dist = distanceToBoundaryMeters(lon, lat, lake);
    if (dist < minDistance) {
      minDistance = dist;
      nearest = lake;
    }
  }

  if (!nearest) {
    return {
      lon,
      lat,
      regionDetected,
      riskLevel: "outside_mapped",
      nearestLake: null,
      distanceMeters: null,
      bufferMeters: 30,
      mappedLakeCount,
      customLakeCount,
      statutoryRule: "Official state portal",
    };
  }

  const bufferMeters = nearest.properties.bufferMeters || 30;

  if (minDistance <= bufferMeters) {
    return {
      lon,
      lat,
      regionDetected,
      riskLevel: "inside_buffer",
      nearestLake: nearest.properties,
      distanceMeters: minDistance,
      bufferMeters,
      mappedLakeCount,
      customLakeCount,
      statutoryRule: nearest.properties.rule,
    };
  }

  if (minDistance <= 300) {
    return {
      lon,
      lat,
      regionDetected,
      riskLevel: "watch_zone",
      nearestLake: nearest.properties,
      distanceMeters: minDistance,
      bufferMeters,
      mappedLakeCount,
      customLakeCount,
      statutoryRule: nearest.properties.rule,
    };
  }

  return {
    lon,
    lat,
    regionDetected,
    riskLevel: "outside_mapped",
    nearestLake: nearest.properties,
    distanceMeters: minDistance,
    bufferMeters,
    mappedLakeCount,
    customLakeCount,
    statutoryRule: nearest.properties.rule,
  };
}

export function buildLakeBuffersGeoJSON(extraLakes: LakeFeature[] = []): FeatureCollection {
  const buffered: Feature[] = [];
  for (const lake of [...LAKES_COLLECTION.features, ...extraLakes]) {
    const meters = lake.properties.bufferMeters || 30;
    const b = buffer(lake, meters / 1000, { units: "kilometers" });
    if (b) {
      b.properties = { ...lake.properties, layerType: "buffer" };
      buffered.push(b);
    }
  }
  return {
    type: "FeatureCollection",
    features: buffered,
  };
}

export function buildAuditKML(audit: SpatialAuditResult): string {
  const lakeName = audit.nearestLake ? audit.nearestLake.name : "Unmapped Area";
  return `<?xml version="1.0" encoding="UTF-8"?>
<kml xmlns="http://www.opengis.net/kml/2.2">
  <Document>
    <name>GroundTruth Spatial Audit Packet</name>
    <description>Generated locally by GroundTruth (Zero-PII Civic Audit). Risk: ${audit.riskLevel}</description>
    <Placemark>
      <name>Audited Pin (${audit.riskLevel.toUpperCase()})</name>
      <description><![CDATA[
        <p><strong>Nearest Mapped Lake:</strong> ${lakeName}</p>
        <p><strong>Distance to Mapped Edge:</strong> ${audit.distanceMeters ?? "N/A"} m</p>
        <p><strong>Rule:</strong> ${audit.statutoryRule}</p>
      ]]></description>
      <Point>
        <coordinates>${audit.lon},${audit.lat},0</coordinates>
      </Point>
    </Placemark>
  </Document>
</kml>`;
}
