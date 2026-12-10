"use client";

import { useEffect, useState } from "react";
import EarthLoader from "./EarthLoader";

/** Shortest time the splash stays up, so it doesn't just flash. */
const MIN_MS = 700;
/** Safety cap: never hold the page longer than this, even if something hangs (e.g. offline). */
const MAX_MS = 15000;
/** Matches the CSS fade duration in globals.css. */
const FADE_MS = 500;

/**
 * Everything the site needs before it opens. The lazily-split sections are fetched here, during
 * the splash, so they are already in place when the visitor scrolls to them.
 */
const TASKS: { label: string; run: () => Promise<unknown> }[] = [
  {
    label: "Page & images",
    run: () =>
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise((r) => window.addEventListener("load", r, { once: true })),
  },
  { label: "Fonts", run: () => document.fonts?.ready ?? Promise.resolve() },
  { label: "Partner map", run: () => import("@/components/partners/PartnerExplorer") },
  { label: "Programs", run: () => import("@/components/home/Programs") },
  { label: "Journey", run: () => import("@/components/home/StudentJourney") },
];

/** Two frames: lets freshly loaded sections render before the curtain lifts. */
const afterPaint = () =>
  new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));

/**
 * Full-screen loader: the whole website loads behind it, then it fades away.
 *
 * Server-rendered, so it paints with the very first HTML before any JavaScript. Scrolling is
 * locked while it is up. If JavaScript never runs, a CSS animation removes it after 15 s.
 */
export default function SplashLoader() {
  const [phase, setPhase] = useState<"show" | "fade" | "gone">("show");
  const [done, setDone] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    let cancelled = false;
    let fadeTimer = 0;
    let goneTimer = 0;

    const finish = () => {
      if (cancelled || fadeTimer) return;
      const wait = Math.max(0, MIN_MS - (performance.now() - start));
      fadeTimer = window.setTimeout(() => {
        root.style.overflow = prevOverflow;
        setPhase("fade");
        goneTimer = window.setTimeout(() => setPhase("gone"), FADE_MS);
      }, wait);
    };

    const all = TASKS.map((t) =>
      t
        .run()
        .catch(() => undefined) // a failed piece shouldn't trap the visitor behind the splash
        .then(() => {
          if (!cancelled) setDone((n) => n + 1);
        }),
    );
    void Promise.all(all).then(afterPaint).then(finish);
    const cap = window.setTimeout(finish, MAX_MS);

    return () => {
      cancelled = true;
      root.style.overflow = prevOverflow;
      window.clearTimeout(cap);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(goneTimer);
    };
  }, []);

  if (phase === "gone") return null;

  const pct = Math.round((done / TASKS.length) * 100);

  return (
    <div
      className={`splash-loader ${phase === "fade" ? "is-fading" : ""}`}
      aria-busy={phase === "show"}
    >
      <div className="flex flex-col items-center gap-6">
        <EarthLoader label="International Relations · VIT Chennai" tone="on-blue" />
        <div className="w-48">
          <div
            className="h-px w-full overflow-hidden bg-white/15"
            role="progressbar"
            aria-label="Loading the website"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={pct}
          >
            <div
              className="h-full bg-white transition-[width] duration-300 ease-out"
              style={{ width: `${Math.max(6, pct)}%` }}
            />
          </div>
          <p className="mt-3 text-center font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.18em] text-white/60">
            Loading {pct}%
          </p>
        </div>
      </div>
    </div>
  );
}
