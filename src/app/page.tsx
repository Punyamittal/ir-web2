import { Footer } from "@/components/footer";
import {
  About,
  EventsDeadlines,
  FAQ,
  ImmigrationCompliance,
  ImpactStrip,
  StudentStories,
} from "@/components/home";
import HeroAtlas from "@/components/home/HeroAtlas";
import MarqueeRibbon from "@/components/home/MarqueeRibbon";
import PartnerExplorerLazy from "@/components/partners/PartnerExplorerLazy";
import Navbar from "@/components/navbar";
import SectionSkeleton from "@/components/ui/SectionSkeleton";
import dynamic from "next/dynamic";

const Programs = dynamic(() => import("@/components/home/Programs"), {
  loading: () => (
    <SectionSkeleton id="programs" label="Loading programs" className="min-h-[900px]" />
  ),
});

const StudentJourney = dynamic(
  () => import("@/components/home/StudentJourney"),
  {
    loading: () => (
      <SectionSkeleton id="journey" label="Loading journey" className="min-h-[640px]" />
    ),
  },
);

export default function Home() {
  return (
    <>
      {/* The splash (SplashLoader in layout.tsx) is only an overlay: this page still renders and
          hydrates underneath it, so the loader never delays the content itself. */}
      <main className="bg-white">
        {/* Hero — pixel atlas of our partners. svh: stable on phones (100vh grows and shrinks
            with the address bar and makes the hero jump). */}
        <div
          id="hero"
          className="relative flex h-screen w-full flex-col bg-[#0a0d11] supports-[height:100svh]:h-svh"
        >
          <Navbar />
          <HeroAtlas />
        </div>

        <ImpactStrip />
        <MarqueeRibbon />
        <About />

        <PartnerExplorerLazy />

        <Programs />
        <StudentJourney />
        <ImmigrationCompliance />
        <StudentStories />
        <EventsDeadlines />
        <FAQ />

        <Footer />
      </main>
    </>
  );
}
