import type { Metadata } from "next";
import HeaderNav from "@/components/HeaderNav";
import PageBreadcrumbs from "@/components/PageBreadcrumbs";
import StickyImpactShowcase from "@/components/StickyImpactShowcase";
import HorizontalScrollTrack from "@/components/HorizontalScrollTrack";
import ScrollDataViz from "@/components/ScrollDataViz";
import ChannelCaseStudies from "@/components/ChannelCaseStudies";
import ScrollTimeline from "@/components/ScrollTimeline";
import SkillsAndCredentials from "@/components/SkillsAndCredentials";
import FaqAndFooter from "@/components/FaqAndFooter";

export const metadata: Metadata = {
  title: "Portfolio | Ram Palla — SEO, AEO, GEO, ASO & Paid Growth Case Studies",
  description:
    "Full scroll-tracked portfolio of Ram Palla: 20-day Google blog rankings, AEO/GEO/LLMO, +150% app installs, 40%–50% lower CPI, +35% ROAS, and 5+ years of experience.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <HeaderNav />
      <main id="top">
        <section className="inner-hero">
          <div className="container">
            <PageBreadcrumbs items={[{ label: "Portfolio" }]} />
            <div className="eyebrow">
              <span>PORTFOLIO · CASE STUDIES &amp; SCROLL TRACK</span>
            </div>
            <h1 className="inner-hero__title">
              Work that brought{" "}
              <em className="serif-accent">real installs &amp; rankings.</em>
            </h1>
            <p className="inner-hero__sub">
              Every metric below comes from hands-on execution across
              ProjectTree Infotech, Pursuit Industries, Earmarrk, Prelax
              Infotech, and ForeFront Infotech since 2019.
            </p>
            <div className="pf-facts" style={{ marginTop: 24 }}>
              <span className="fact-pill">Since 2019 · 5+ years</span>
              <span className="fact-pill">150%+ App install growth</span>
              <span className="fact-pill">40–50% Lower CPI</span>
              <span className="fact-pill">20-Day Google blog ranking</span>
              <a href="#seo-aso" className="fact-pill fact-pill--dark">
                Jump to SEO &amp; ASO charts →
              </a>
            </div>
          </div>
        </section>

        <StickyImpactShowcase />
        <HorizontalScrollTrack />
        <ScrollDataViz />
        <ChannelCaseStudies />
        <ScrollTimeline />
        <SkillsAndCredentials />
        <FaqAndFooter />
      </main>
    </>
  );
}
