import lakesRaw from "@/data/lakes.json";

export interface GeocodeSuggestion {
  label: string;
  lat: number;
  lon: number;
  source: string;
}

interface LocalFeature {
  properties: {
    name: string;
    city: string;
    state: string;
    lat: number;
    lon: number;
  };
}

const LOCAL_NEIGHBORHOODS = [
  { name: "Kondapur, Hyderabad, Telangana", lat: 17.4622, lon: 78.3568 },
  { name: "Madhapur, Hyderabad, Telangana", lat: 17.4486, lon: 78.3908 },
  { name: "Ameenpur, Sangareddy, Telangana", lat: 17.5236, lon: 78.3278 },
  { name: "Kompally, Hyderabad, Telangana", lat: 17.5403, lon: 78.4879 },
  { name: "Shamshabad, Ranga Reddy, Telangana", lat: 17.2583, lon: 78.4041 },
  { name: "Whitefield, Bengaluru, Karnataka", lat: 12.9698, lon: 77.7499 },
  { name: "Bellandur, Bengaluru, Karnataka", lat: 12.9279, lon: 77.6762 },
  { name: "HSR Layout, Bengaluru, Karnataka", lat: 12.9121, lon: 77.6446 },
  { name: "Yelahanka, Bengaluru, Karnataka", lat: 13.1007, lon: 77.5963 },
  { name: "Hebbal, Bengaluru, Karnataka", lat: 13.0358, lon: 77.597 },
];

/**
 * Resolves area names, local lakes, and Indian neighborhoods entirely in the browser
 * via local GeoJSON lookup plus Nominatim OpenStreetMap CORS search.
 */
export async function searchLocations(rawQuery: string): Promise<GeocodeSuggestion[]> {
  const q = rawQuery.trim();
  if (q.length < 2) return [];

  const qLower = q.toLowerCase();
  const lakeFeatures = (lakesRaw as unknown as { features: LocalFeature[] }).features;

  const localMatches: GeocodeSuggestion[] = [
    ...lakeFeatures
      .filter(
        (f) =>
          f.properties.name.toLowerCase().includes(qLower) ||
          f.properties.city.toLowerCase().includes(qLower)
      )
      .map((f) => ({
        label: `${f.properties.name}, ${f.properties.city} (${f.properties.state})`,
        lat: f.properties.lat,
        lon: f.properties.lon,
        source: "GroundTruth Lake Index",
      })),
    ...LOCAL_NEIGHBORHOODS.filter((n) => n.name.toLowerCase().includes(qLower)).map((n) => ({
      label: n.name,
      lat: n.lat,
      lon: n.lon,
      source: "City Neighborhood",
    })),
  ].slice(0, 4);

  try {
    const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
      `${q}, India`
    )}&format=json&limit=5`;
    const res = await fetch(url, {
      signal: AbortSignal.timeout(4500),
    });
    if (res.ok) {
      const data = (await res.json()) as { display_name: string; lat: string; lon: string }[];
      const remote: GeocodeSuggestion[] = data.map((d) => ({
        label: d.display_name,
        lat: Number.parseFloat(d.lat),
        lon: Number.parseFloat(d.lon),
        source: "OpenStreetMap",
      }));
      return [...localMatches, ...remote].slice(0, 6);
    }
  } catch {
    // Graceful fallback to local matches if offline or Nominatim throttled
  }

  return localMatches;
}
