import { BackgroundGlow } from "@/components/BackgroundGlow";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TierGrid } from "@/components/TierGrid";
import { TeaserGrid } from "@/components/TeaserGrid";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <BackgroundGlow />
      <div className="relative z-10 mx-auto max-w-270 px-8">
        <Header />
        <Hero />
        <div className="h-20" />
        <TierGrid />
        <TeaserGrid />
        <FaqAccordion />
        <Footer />
      </div>
    </main>
  );
}
