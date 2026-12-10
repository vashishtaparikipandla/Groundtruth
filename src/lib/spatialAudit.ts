import {
  booleanPointInPolygon,
  buffer,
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

export interface SpatialAuditResult {
  lon: number;
  lat: number;
  riskLevel: SpatialRiskLevel;
  nearestLake: LakeProperties | null;
  distanceMeters: number | null;
  bufferMeters: number;
  mappedLakeCount: number;
  statutoryRule: string;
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

export function runSpatialAudit(lon: number, lat: number): SpatialAuditResult {
  const pt = point([lon, lat]);
  const mappedLakeCount = LAKES_COLLECTION.features.length;
  let nearest: LakeFeature | null = null;
  let minDistance = Number.POSITIVE_INFINITY;

  for (const lake of LAKES_COLLECTION.features) {
    if (booleanPointInPolygon(pt, lake)) {
      return {
        lon,
        lat,
        riskLevel: "inside_ftl",
        nearestLake: lake.properties,
        distanceMeters: 0,
        bufferMeters: lake.properties.bufferMeters || 30,
        mappedLakeCount,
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
      riskLevel: "outside_mapped",
      nearestLake: null,
      distanceMeters: null,
      bufferMeters: 30,
      mappedLakeCount,
      statutoryRule: "Official state portal",
    };
  }

  const bufferMeters = nearest.properties.bufferMeters || 30;

  if (minDistance <= bufferMeters) {
    return {
      lon,
      lat,
      riskLevel: "inside_buffer",
      nearestLake: nearest.properties,
      distanceMeters: minDistance,
      bufferMeters,
      mappedLakeCount,
      statutoryRule: nearest.properties.rule,
    };
  }

  if (minDistance <= 300) {
    return {
      lon,
      lat,
      riskLevel: "watch_zone",
      nearestLake: nearest.properties,
      distanceMeters: minDistance,
      bufferMeters,
      mappedLakeCount,
      statutoryRule: nearest.properties.rule,
    };
  }

  return {
    lon,
    lat,
    riskLevel: "outside_mapped",
    nearestLake: nearest.properties,
    distanceMeters: minDistance,
    bufferMeters,
    mappedLakeCount,
    statutoryRule: nearest.properties.rule,
  };
}

export function buildLakeBuffersGeoJSON(): FeatureCollection {
  const buffered: Feature[] = [];
  for (const lake of LAKES_COLLECTION.features) {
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
