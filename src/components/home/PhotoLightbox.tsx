"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

export type LightboxPhoto = { src: string; alt: string; w: number; h: number };

type PhotoLightboxProps = {
  title: string;
  photos: LightboxPhoto[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
};

/** Full-screen photo viewer: arrows / ← → keys to browse, Esc or the backdrop to close. */
export default function PhotoLightbox({
  title,
  photos,
  index,
  onIndex,
  onClose,
}: PhotoLightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const thumbsRef = useRef<HTMLDivElement>(null);
  const n = photos.length;
  const photo = photos[index];
  const go = (d: number) => onIndex((index + d + n) % n);

  // Focus in, page scroll locked, focus back to the opener on close
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
      opener?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") onIndex((index + 1) % n);
      else if (e.key === "ArrowLeft") onIndex((index - 1 + n) % n);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, n, onClose, onIndex]);

  // Keep the current thumbnail in view
  useEffect(() => {
    thumbsRef.current
      ?.querySelector<HTMLElement>(`[data-thumb="${index}"]`)
      ?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [index]);

  if (!photo) return null;

  const navBtn =
    "flex size-11 shrink-0 items-center justify-center border border-white/30 font-[family-name:var(--font-mono)] text-lg text-white transition hover:bg-white hover:text-black";

  // Portalled to <body> so no transformed ancestor (reveal animations) can trap the fixed overlay
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${title} photos`}
      className="fixed inset-0 z-[100] flex flex-col bg-black/92 text-white"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <p className="min-w-0 truncate font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.16em] text-white/70">
          {title} · {index + 1} / {n}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close photos"
          className="border border-white/30 px-3 py-1.5 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.14em] transition hover:bg-white hover:text-black"
        >
          Close ✕
        </button>
      </div>

      <div
        className="flex min-h-0 flex-1 items-center gap-3 px-3 sm:gap-5 sm:px-6"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className={navBtn}>
          ←
        </button>
        <figure className="relative h-full min-w-0 flex-1">
          <Image
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="100vw"
            className="object-contain"
            priority
          />
          <figcaption className="sr-only">{photo.alt}</figcaption>
        </figure>
        <button type="button" onClick={() => go(1)} aria-label="Next photo" className={navBtn}>
          →
        </button>
      </div>

      <p className="px-5 pt-3 text-center text-sm text-white/80 sm:px-8" aria-live="polite">
        {photo.alt}
      </p>

      <div
        ref={thumbsRef}
        className="flex gap-2 overflow-x-auto px-5 py-4 [scrollbar-width:none] sm:px-8 [&::-webkit-scrollbar]:hidden"
      >
        {photos.map((p, i) => (
          <button
            key={p.src}
            type="button"
            data-thumb={i}
            onClick={() => onIndex(i)}
            aria-label={`Photo ${i + 1}: ${p.alt}`}
            aria-current={i === index}
            className={`relative h-14 w-20 shrink-0 overflow-hidden border transition ${
              i === index ? "border-white opacity-100" : "border-transparent opacity-50 hover:opacity-90"
            }`}
          >
            <Image src={p.src} alt="" fill sizes="80px" className="object-cover" />
          </button>
        ))}
      </div>
    </div>,
    document.body,
  );
}
