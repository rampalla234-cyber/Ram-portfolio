import type { Metadata } from "next";
import HeaderNav from "@/components/HeaderNav";
import PageBreadcrumbs from "@/components/PageBreadcrumbs";
import BlogIndexClient from "@/components/BlogIndexClient";
import FaqAccordion from "@/components/FaqAccordion";
import CtaBanner from "@/components/CtaBanner";
import SiteFooter from "@/components/SiteFooter";
import { FAQ_ITEMS } from "@/data/ramPortfolio";

export const metadata: Metadata = {
  title: "Blog | Ram Palla — SEO, AEO, GEO, LLMO, ASO & Paid Ads Guides",
  description:
    "In-depth guides on SEO vs AEO vs GEO vs LLMO, 2026 Technical SEO & Core Web Vitals (INP, LCP, CLS), ASO CPI reduction, Google App Campaigns tROAS, and Meta Click-to-WhatsApp ads.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <HeaderNav />
      <main id="top">
        <section className="inner-hero">
          <div className="container">
            <PageBreadcrumbs items={[{ label: "Blog" }]} />
            <div className="eyebrow">
              <span>BLOG · SEO, AEO, GEO, LLMO &amp; GROWTH GUIDES</span>
            </div>
            <h1 className="inner-hero__title">
              Field guides built to{" "}
              <em className="serif-accent">rank &amp; convert.</em>
            </h1>
            <p className="inner-hero__sub">
              Research-backed technical breakdowns on Google Search, AI
              Overviews (GEO), Core Web Vitals, App Store Optimization, Target
              ROAS App Campaigns, and Meta Click-to-WhatsApp funnels.
            </p>
          </div>
        </section>

        <BlogIndexClient />

        <FaqAccordion
          eyebrow="BLOG FAQ"
          title="Search &amp; growth questions"
          accent="people ask."
          items={FAQ_ITEMS}
        />

        <CtaBanner />
        <SiteFooter />
      </main>
    </>
  );
}
