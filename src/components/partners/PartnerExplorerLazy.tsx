"use client";

import SectionSkeleton from "@/components/ui/SectionSkeleton";
import dynamic from "next/dynamic";

/**
 * The partner map (globe, map data, clustering) is browser-only, so it is split out and loaded on
 * the client. SplashLoader fetches this same chunk while the splash is up, so by the time the
 * site opens the map is already rendered; the skeleton only shows if that fetch is slow.
 */
const PartnerExplorer = dynamic(
  () => import("./PartnerExplorer").then((m) => m.default),
  {
    ssr: false,
    loading: () => (
      <SectionSkeleton
        id="partners"
        label="Connecting partner map"
        tone="blue"
        className="min-h-[1100px] lg:min-h-[960px]"
      />
    ),
  },
);

export default function PartnerExplorerLazy() {
  return <PartnerExplorer />;
}
