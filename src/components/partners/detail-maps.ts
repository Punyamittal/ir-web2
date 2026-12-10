import { geoContains } from "d3-geo";
import { feature } from "topojson-client";
import type {
  GeometryCollection,
  GeometryObject,
  Topology,
} from "topojson-specification";
// Low-detail outlines: already loaded for the globe, so a country close-up costs no download.
import countries110 from "world-atlas/countries-110m.json";

import type { LonLat } from "./land-dots";
import { ISO2_TO_NUMERIC } from "./types";

type CountriesTopo = Topology<{ countries: GeometryCollection }>;

type TopoCache = {
  topo: CountriesTopo | null;
  loading: Promise<CountriesTopo> | null;
};

const countries50Cache: TopoCache = { topo: null, loading: null };
const featureCache = new Map<string, GeoJSON.Feature | null>();
const dotsCache = new Map<string, LonLat[]>();

const CDN_50 =
  "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json";

async function loadFromCdn(cdn: string): Promise<CountriesTopo> {
  const res = await fetch(cdn, { cache: "force-cache" });
  if (!res.ok) throw new Error(`Failed to load ${cdn}`);
  return (await res.json()) as CountriesTopo;
}

/** 50m countries (single-country extract only — never expand the world). */
export async function loadCountries50m(): Promise<CountriesTopo> {
  if (countries50Cache.topo) return countries50Cache.topo;
  if (countries50Cache.loading) return countries50Cache.loading;

  countries50Cache.loading = (async () => {
    try {
      const mod = await import("world-atlas/countries-50m.json");
      countries50Cache.topo = (mod.default ?? mod) as unknown as CountriesTopo;
      return countries50Cache.topo;
    } catch {
      countries50Cache.topo = await loadFromCdn(CDN_50);
      return countries50Cache.topo;
    } finally {
      countries50Cache.loading = null;
    }
  })();

  return countries50Cache.loading;
}

export function countryFeatureFromTopo(
  topo: CountriesTopo,
  countryCode: string,
): GeoJSON.Feature | null {
  const id = ISO2_TO_NUMERIC[countryCode];
  if (!id) return null;
  const geoms = topo.objects.countries.geometries as GeometryObject[];
  const geom = geoms.find((g) => {
    const fid = String((g as { id?: string | number }).id ?? "");
    return (
      fid === String(Number(id)) || fid.padStart(3, "0") === id.padStart(3, "0")
    );
  });
  if (!geom) return null;
  return feature(topo, geom) as GeoJSON.Feature;
}

export async function getDetailedCountryFeature(
  countryCode: string,
): Promise<GeoJSON.Feature | null> {
  const cacheKey = `detail:${countryCode}`;
  if (featureCache.has(cacheKey)) return featureCache.get(cacheKey)!;

  // Low-detail (110m) outline first. The old 10m coastline was a 3.7 MB download and made dot
  // filling ~100x slower (minutes for the USA); at dot spacing the extra coastline isn't visible.
  const feat110 = countryFeatureFromTopo(
    countries110 as unknown as CountriesTopo,
    countryCode,
  );
  if (feat110) {
    featureCache.set(cacheKey, feat110);
    return feat110;
  }

  // Small countries (e.g. Singapore) don't exist at 110m: use the 50m file for those only.
  const topo50 = await loadCountries50m();
  const feat50 = countryFeatureFromTopo(topo50, countryCode);
  featureCache.set(cacheKey, feat50);
  return feat50;
}

function yieldToMain(): Promise<void> {
  return new Promise((resolve) => {
    if (typeof requestIdleCallback !== "undefined") {
      requestIdleCallback(() => resolve(), { timeout: 24 });
    } else {
      setTimeout(resolve, 0);
    }
  });
}

export type SampleDotsOptions = {
  stepDeg?: number;
  maxDots?: number;
  /** Limit sampling to a lon/lat window (campus zoom). */
  clipBBox?: [number, number, number, number];
};

/**
 * Dense country-only dots. Chunked so the tab stays interactive.
 */
export async function sampleCountryDots(
  countryFeature: GeoJSON.Feature,
  opts: SampleDotsOptions = {},
): Promise<LonLat[]> {
  const stepDeg = opts.stepDeg ?? 0.32;
  const maxDots = opts.maxDots ?? 7500;
  const clip = opts.clipBBox;

  const key = `${String(countryFeature.id ?? "c")}:${stepDeg}:${maxDots}:${clip?.map((n) => n.toFixed(2)).join(",") ?? "full"}`;
  const hit = dotsCache.get(key);
  if (hit) return hit;

  const pts: LonLat[] = [];
  let ops = 0;

  // Fill each landmass inside its own box. Scanning one box around the whole country made the
  // USA (Alaska + Aleutians cross the date line) sweep the entire globe.
  for (const part of splitPolygons(countryFeature)) {
    let [minLon, minLat, maxLon, maxLat] = featureBBox(part);
    if (clip) {
      minLon = Math.max(minLon, clip[0]);
      minLat = Math.max(minLat, clip[1]);
      maxLon = Math.min(maxLon, clip[2]);
      maxLat = Math.min(maxLat, clip[3]);
    }
    if (minLon > maxLon || minLat > maxLat) continue;

    for (let lat = minLat; lat <= maxLat; lat += stepDeg) {
      const cos = Math.cos((lat * Math.PI) / 180);
      const lngStep = stepDeg / Math.max(0.45, cos);
      for (let lng = minLon; lng <= maxLon; lng += lngStep) {
        const p: LonLat = [lng, lat];
        if (geoContains(part, p)) {
          pts.push(p);
          if (pts.length >= maxDots) {
            dotsCache.set(key, pts);
            return pts;
          }
        }
        if (++ops % 450 === 0) await yieldToMain();
      }
    }
  }

  dotsCache.set(key, pts);
  return pts;
}

/** One feature per polygon, biggest box first so the mainland gets dots before small islands. */
function splitPolygons(feat: GeoJSON.Feature): GeoJSON.Feature[] {
  const g = feat.geometry;
  if (!g || g.type !== "MultiPolygon") return [feat];
  const parts = g.coordinates.map(
    (coordinates): GeoJSON.Feature => ({
      type: "Feature",
      properties: {},
      geometry: { type: "Polygon", coordinates },
    }),
  );
  const area = (f: GeoJSON.Feature) => {
    const [a, b, c, d] = featureBBox(f);
    return (c - a) * (d - b);
  };
  return parts.sort((x, y) => area(y) - area(x));
}

/** Two-pass detail: country fill, then extra-dense campus patch. */
export async function sampleDetailedDots(
  countryFeature: GeoJSON.Feature,
  focus?: { lng: number; lat: number } | null,
): Promise<LonLat[]> {
  const countryDots = await sampleCountryDots(countryFeature, {
    stepDeg: focus ? 0.36 : 0.28,
    maxDots: focus ? 6500 : 9000,
  });

  if (!focus) return countryDots;

  const regional = await sampleCountryDots(countryFeature, {
    stepDeg: 0.16,
    maxDots: 3500,
    clipBBox: campusBBox(focus.lng, focus.lat, 5.5),
  });

  const local = await sampleCountryDots(countryFeature, {
    stepDeg: 0.08,
    maxDots: 3200,
    clipBBox: campusBBox(focus.lng, focus.lat, 2.2),
  });

  // Merge unique-ish points (tighter key near campus)
  const seen = new Set(
    countryDots.map(([a, b]) => `${a.toFixed(3)},${b.toFixed(3)}`),
  );
  const merged = countryDots.slice();
  for (const p of [...regional, ...local]) {
    const k = `${p[0].toFixed(3)},${p[1].toFixed(3)}`;
    if (seen.has(k)) continue;
    seen.add(k);
    merged.push(p);
  }
  return merged;
}

export function featureBBox(
  feat: GeoJSON.Feature,
): [number, number, number, number] {
  const coords: number[][] = [];
  const walk = (c: unknown): void => {
    if (!Array.isArray(c)) return;
    if (typeof c[0] === "number" && typeof c[1] === "number") {
      coords.push(c as number[]);
      return;
    }
    for (const x of c) walk(x);
  };
  if (feat.geometry && "coordinates" in feat.geometry) {
    walk(feat.geometry.coordinates);
  }
  let minLon = 180,
    minLat = 90,
    maxLon = -180,
    maxLat = -90;
  for (const [lon, lat] of coords) {
    minLon = Math.min(minLon, lon);
    maxLon = Math.max(maxLon, lon);
    minLat = Math.min(minLat, lat);
    maxLat = Math.max(maxLat, lat);
  }
  return [minLon, minLat, maxLon, maxLat];
}

export function campusBBox(
  lng: number,
  lat: number,
  padDeg = 2.8,
): [number, number, number, number] {
  return [lng - padDeg, lat - padDeg * 0.75, lng + padDeg, lat + padDeg * 0.75];
}
