import HeaderNav from "@/components/HeaderNav";
import HeroSection from "@/components/HeroSection";
import StickyImpactShowcase from "@/components/StickyImpactShowcase";
import HorizontalScrollTrack from "@/components/HorizontalScrollTrack";
import HomeSections from "@/components/HomeSections";
import FaqAndFooter from "@/components/FaqAndFooter";

export default function HomePage() {
  return (
    <>
      <HeaderNav />
      <main id="top">
        <HeroSection />
        <StickyImpactShowcase />
        <HorizontalScrollTrack />
        <HomeSections />
        <FaqAndFooter />
      </main>
    </>
  );
}
