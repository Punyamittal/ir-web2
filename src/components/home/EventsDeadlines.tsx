"use client";

import { eventsContent } from "@/data/home";
import { displayText } from "@/lib/display-text";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import PhotoLightbox from "./PhotoLightbox";
import SectionHeading from "./SectionHeading";
import { Reveal, RevealItem } from "./Reveal";

function PastEventsCarousel() {
  const { pastEvents } = eventsContent;
  const scrollerRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  /** "View all events": swap the carousel for a grid of every event. */
  const [expanded, setExpanded] = useState(false);
  /** Open photo gallery: which event, which photo. */
  const [gallery, setGallery] = useState<{ id: string; index: number } | null>(null);
  const galleryEvent = gallery ? pastEvents.find((e) => e.id === gallery.id) : undefined;
  const closeGallery = useCallback(() => setGallery(null), []);
  const setGalleryIndex = useCallback(
    (index: number) => setGallery((g) => (g ? { ...g, index } : g)),
    [],
  );

  const toggleAll = () => {
    const next = !expanded;
    setExpanded(next);
    // Collapsing shortens the page a lot: bring the heading back so the reader isn't lost.
    if (!next) headRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const step = useCallback((dir: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-past-card]");
    const amount = card ? card.offsetWidth + 24 : el.clientWidth * 0.8;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    if (dir === 1 && atEnd) {
      el.scrollTo({ left: 0, behavior: "smooth" });
    } else {
      el.scrollBy({ left: dir * amount, behavior: "smooth" });
    }
  }, []);

  useEffect(() => {
    if (paused || expanded || gallery) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => step(1), 4500);
    return () => window.clearInterval(id);
  }, [paused, expanded, gallery, step]);

  return (
    <div className="mt-16 scroll-mt-24" ref={headRef}>
      <div className="flex items-end justify-between gap-4 border-b border-line pb-3">
        <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.18em] text-fg-muted">
          Previous events · {pastEvents.length}
        </p>
        <div className={`flex gap-2 ${expanded ? "invisible" : ""}`}>
          {([-1, 1] as const).map((dir) => (
            <button
              key={dir}
              type="button"
              onClick={() => step(dir)}
              aria-label={dir === -1 ? "Previous event" : "Next event"}
              className="flex size-9 items-center justify-center border border-line-strong font-[family-name:var(--font-mono)] text-sm text-heading transition hover:bg-accent hover:text-on-accent"
            >
              {dir === -1 ? "←" : "→"}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={scrollerRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        className={
          expanded
            ? "mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            : "mt-6 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        }
        aria-label="Previous events"
      >
        {pastEvents.map((ev) => (
          <figure
            key={ev.id}
            data-past-card
            className={`border border-line-strong bg-card ${
              expanded ? "" : "w-[min(85vw,360px)] shrink-0 snap-start"
            }`}
          >
            <div className="relative aspect-[3/2] overflow-hidden border-b border-line">
              {ev.imageUrl && ev.photos?.length ? (
                <button
                  type="button"
                  onClick={() => setGallery({ id: ev.id, index: 0 })}
                  aria-label={`View ${ev.photos.length} photos from ${displayText(ev.title)}`}
                  className="group absolute inset-0 block"
                >
                  <Image
                    src={ev.imageUrl}
                    alt=""
                    fill
                    loading="eager"
                    sizes="(max-width: 640px) 85vw, 360px"
                    className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute right-3 bottom-3 bg-black/70 px-2 py-1 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.14em] text-white">
                    {ev.photos.length} photos
                  </span>
                </button>
              ) : ev.imageUrl ? (
                <Image
                  src={ev.imageUrl}
                  alt={displayText(ev.title)}
                  fill
                  // eager: loaded behind the splash so the carousel is ready when the site opens
                  loading="eager"
                  sizes="(max-width: 640px) 85vw, 360px"
                  className="object-cover"
                />
              ) : (
                // No photo yet: a poster-style tile with the date and event name.
                <div
                  aria-hidden
                  className="surface-blue flex h-full flex-col justify-between p-5 text-white"
                >
                  <div className="flex items-baseline gap-2">
                    <span className="font-[family-name:var(--font-display)] text-5xl font-medium leading-none">
                      {ev.day}
                    </span>
                    <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.18em] text-white/70">
                      {ev.month} 2026
                    </span>
                  </div>
                  <p className="font-[family-name:var(--font-display)] text-2xl font-medium leading-tight">
                    {ev.title}
                  </p>
                </div>
              )}
            </div>
            <figcaption className="p-4">
              <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.14em] text-cobalt-500">
                {ev.date} · {ev.organiser}
              </p>
              <p className="mt-1 font-[family-name:var(--font-display)] text-lg font-medium leading-snug text-heading">
                {displayText(ev.title)}
              </p>
              {ev.summary && (
                <p className="mt-2 text-sm leading-snug text-fg-muted">{ev.summary}</p>
              )}
              {ev.guest && (
                <p className="mt-2 text-sm leading-snug text-fg-muted">
                  <span className="text-heading">Guest:</span> {ev.guest}
                </p>
              )}
              {ev.photos?.length ? (
                <button
                  type="button"
                  onClick={() => setGallery({ id: ev.id, index: 0 })}
                  className="mt-3 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.14em] text-accent ink-underline"
                >
                  View photos →
                </button>
              ) : null}
            </figcaption>
          </figure>
        ))}
      </div>

      <button
        type="button"
        onClick={toggleAll}
        aria-expanded={expanded}
        className="mt-10 inline-block font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.14em] text-accent ink-underline"
      >
        {expanded ? "Show fewer events ↑" : "View all events →"}
      </button>

      {galleryEvent?.photos && gallery && (
        <PhotoLightbox
          title={displayText(galleryEvent.title)}
          photos={galleryEvent.photos}
          index={gallery.index}
          onIndex={setGalleryIndex}
          onClose={closeGallery}
        />
      )}
    </div>
  );
}

function useCountdown(iso: string) {
  const [parts, setParts] = useState({ d: 0, h: 0, m: 0 });
  useEffect(() => {
    const target = new Date(iso).getTime();
    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      setParts({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
      });
    };
    tick();
    const id = window.setInterval(tick, 30000);
    return () => window.clearInterval(id);
  }, [iso]);
  return parts;
}

function Flap({ value }: { value: number }) {
  const s = String(value).padStart(2, "0");
  return (
    <span className="inline-flex overflow-hidden border border-white/20 bg-cobalt-900 font-[family-name:var(--font-mono)] text-2xl tabular-nums text-white sm:text-3xl">
      <span className="px-2 py-1">{s}</span>
    </span>
  );
}

export default function EventsDeadlines() {
  const { eyebrow, heading, events, deadline, news } = eventsContent;
  const cd = useCountdown(deadline.iso);

  return (
    <section id="events" className="surface-light py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow={eyebrow}
            heading={[heading[0], heading[1].replace(/\.$/, "")]}
            align="left"
          />
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-5">
          <Reveal stagger className="space-y-4 lg:col-span-3">
            {events.map((ev) => (
              <RevealItem key={ev.id}>
                <article className="relative flex border border-line-strong bg-card">
                  {/* Perforated left edge */}
                  <div
                    aria-hidden
                    className="w-3 shrink-0 border-r border-dashed border-line-strong/40"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle at 0 50%, var(--bg) 3px, transparent 3.2px)",
                      backgroundSize: "12px 12px",
                      backgroundPosition: "-6px 0",
                    }}
                  />
                  <div className="flex w-16 shrink-0 flex-col items-center justify-center border-r border-line py-4">
                    <span className="font-[family-name:var(--font-display)] text-3xl font-medium leading-none text-heading">
                      {ev.day}
                    </span>
                    <span className="mt-1 font-[family-name:var(--font-mono)] text-[10px] tracking-wider text-fg-muted">
                      {ev.month}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1 p-4">
                    <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.14em] text-cobalt-500">
                      {ev.type}
                    </p>
                    <h3 className="mt-1 font-[family-name:var(--font-display)] text-lg font-medium text-heading">
                      {displayText(ev.title)}
                    </h3>
                    <p className="mt-1 text-sm text-fg-muted">{ev.location}</p>
                  </div>
                  <a
                    href={ev.href}
                    className="m-3 hidden shrink-0 self-center border border-line-strong px-3 py-2 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.12em] text-heading transition hover:bg-accent hover:text-on-accent sm:inline-flex"
                  >
                    Register
                  </a>
                </article>
              </RevealItem>
            ))}
          </Reveal>

          <Reveal delay={0.08} className="space-y-6 lg:col-span-2">
            {/* Departures board */}
            <div className="border border-cobalt-700 bg-cobalt-700 p-5 text-white">
              <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.18em] text-cobalt-200">
                Departures · {deadline.label}
              </p>
              <p className="mt-3 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.1em] text-white">
                {displayText(deadline.program)} · Status: Boarding
              </p>
              <div className="mt-5 flex items-end justify-between gap-2">
                {[
                  { v: cd.d, l: "Days" },
                  { v: cd.h, l: "Hrs" },
                  { v: cd.m, l: "Min" },
                ].map((p) => (
                  <div key={p.l} className="text-center">
                    <Flap value={p.v} />
                    <p className="mt-2 font-[family-name:var(--font-mono)] text-[9px] uppercase tracking-[0.14em] text-cobalt-200">
                      {p.l}
                    </p>
                  </div>
                ))}
              </div>
              <a
                href={deadline.href}
                className="mt-6 inline-flex w-full items-center justify-center border border-white bg-white px-4 py-2.5 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.14em] text-cobalt-700 transition hover:bg-cobalt-50"
              >
                Apply now
              </a>
            </div>

            {/* Newspaper column */}
            <div className="border-l border-line-strong pl-4">
              <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.18em] text-fg-muted">
                Latest news
              </p>
              <ul className="mt-3 space-y-4">
                {news.map((n) => (
                  <li key={n.id}>
                    <a href={n.href} className="group block">
                      <p className="font-[family-name:var(--font-display)] text-lg font-medium leading-snug text-heading group-hover:text-accent">
                        {displayText(n.title)}
                      </p>
                      <p className="mt-1 font-[family-name:var(--font-mono)] text-[10px] text-fg-muted">
                        {n.date}
                      </p>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <PastEventsCarousel />
      </div>
    </section>
  );
}
