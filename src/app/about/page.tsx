import type { Metadata } from "next";
import Link from "next/link";
import HeaderNav from "@/components/HeaderNav";
import PageBreadcrumbs from "@/components/PageBreadcrumbs";
import ScrollTimeline from "@/components/ScrollTimeline";
import SkillsAndCredentials from "@/components/SkillsAndCredentials";
import FaqAccordion from "@/components/FaqAccordion";
import CtaBanner from "@/components/CtaBanner";
import SiteFooter from "@/components/SiteFooter";
import { FAQ_ITEMS, RAM_PROFILE } from "@/data/ramPortfolio";

export const metadata: Metadata = {
  title: "About | Ram Palla — Digital Marketing Executive",
  description:
    "About Ram Palla: 5+ years in SEO, AEO/GEO, ASO, Google Ads & Meta Ads, MCA from Gujarat Technology University, BCA from VNSGU, fluent in English, Telugu, Hindi & Gujarati.",
  alternates: { canonical: "/about" },
};

const JOURNEY_CARDS = [
  {
    period: "2014 – 2019",
    title: "BCA & MCA Foundations",
    desc: "Completed Bachelor (VNSGU) and Master of Computer Application (Gujarat Technology University), building strong technical fluency.",
  },
  {
    period: "2019 – 2020",
    title: "SEO Analyst · ForeFront Infotech",
    desc: "Mastered On-Page SEO, white-hat Off-Page link building, crawl error fixes, XML sitemaps, and site speed optimization.",
  },
  {
    period: "2020 – 2025",
    title: "Prelax Infotech & Earmarrk",
    desc: "Scaled gaming app installs by +150% (Prelax) and +120% (Earmarrk) while cutting CPI by 40%–50% and lifting ROAS by +30%–35%.",
  },
  {
    period: "2025 – Present",
    title: "Pursuit Industries & ProjectTree",
    desc: "Expanded into full-funnel B2B/B2C Meta Ads, Search Ads, ASO, and 20-day Google blog rankings as Digital Marketing Executive.",
  },
];

const FOCUS_PILLARS = [
  {
    num: "01",
    title: "Technical & Content SEO",
    desc: "Diagnosing crawlability, XML sitemaps, internal linking, and intent-driven blogs that rank quickly and sustainably.",
  },
  {
    num: "02",
    title: "Gaming ASO & App Campaigns",
    desc: "Blending App Store keyword/listing conversion with Google App Campaigns tuned for In-App Purchases and Target ROAS.",
  },
  {
    num: "03",
    title: "Meta B2B, B2C & WhatsApp Funnels",
    desc: "Running Facebook & Instagram ads across Sales, Lead Generation, Brand Awareness, and WhatsApp enquiry objectives.",
  },
];

export default function AboutPage() {
  return (
    <>
      <HeaderNav />
      <main id="top">
        <section className="inner-hero">
          <div className="container">
            <PageBreadcrumbs items={[{ label: "About" }]} />
            <div className="eyebrow">
              <span>ABOUT · DIGITAL MARKETING EXECUTIVE</span>
            </div>
            <h1 className="inner-hero__title">
              Data-driven marketing grounded in{" "}
              <em className="serif-accent">technical clarity.</em>
            </h1>
            <p className="inner-hero__sub">
              5+ years helping websites rank faster on Google and scaling mobile
              apps with lower CPI and higher ROAS.
            </p>
          </div>
        </section>

        {/* 2-Column Bio Split */}
        <section className="alt-band" style={{ borderTop: 0 }}>
          <div className="container about-preview-grid">
            <div className="monogram-card">
              <div className="proof-card__top" style={{ marginBottom: 0 }}>
                <span className="live-dot" aria-hidden="true" />
                <span
                  className="proof-card__label"
                  style={{ color: "rgba(245, 241, 234, 0.72)" }}
                >
                  KURNOOL, ANDHRA PRADESH · REMOTE &amp; ON-SITE
                </span>
              </div>
              <div className="monogram-card__wm" aria-hidden="true">
                RP.
              </div>
              <div className="monogram-card__meta">
                <strong>{RAM_PROFILE.name}</strong>
                <span>{RAM_PROFILE.role} · Since 2019</span>
              </div>
            </div>

            <div>
              <div className="eyebrow">
                <span>THE SHORT VERSION</span>
              </div>
              <h2 className="section-title" style={{ marginBottom: 16 }}>
                Hi, I&apos;m <em className="serif-accent">Ram Palla.</em>
              </h2>
              <p style={{ color: "var(--muted)", margin: "0 0 14px" }}>
                {RAM_PROFILE.summary}
              </p>
              <p style={{ color: "var(--muted)", margin: "0 0 22px" }}>
                Starting as an SEO Analyst in 2019 after completing my Master of
                Computer Application (MCA), I moved from fixing crawl errors and
                XML sitemaps into scaling gaming apps across ASO and Google App
                Campaigns, and now execute full-funnel SEO, Search, ASO, and
                Meta Ads at ProjectTree Infotech. Explore my{" "}
                <Link
                  href="/portfolio"
                  style={{
                    color: "var(--accent-ink)",
                    fontWeight: 600,
                    textDecoration: "underline",
                  }}
                >
                  case studies and scroll metrics →
                </Link>
              </p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <Link href="/contact" className="btn btn--accent">
                  Get in touch →
                </Link>
                <Link href="/portfolio" className="outline-btn">
                  View portfolio
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 4-Column Journey Cards */}
        <section className="seo-section">
          <div className="container">
            <div className="section-head">
              <div>
                <div className="eyebrow">
                  <span>MY JOURNEY</span>
                </div>
                <h2 className="section-title">
                  From MCA &amp; crawl audits to{" "}
                  <em className="serif-accent">full-funnel scale.</em>
                </h2>
              </div>
            </div>

            <div className="steps-grid">
              {JOURNEY_CARDS.map((card) => (
                <div key={card.period} className="step-card">
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      color: "var(--accent-ink)",
                    }}
                  >
                    {card.period}
                  </span>
                  <h4 style={{ marginTop: 8 }}>{card.title}</h4>
                  <p>{card.desc}</p>
                </div>
              ))}
            </div>

            {/* 3 Focus Pillars */}
            <div style={{ marginTop: 64 }}>
              <div className="eyebrow">
                <span>WHAT I FOCUS ON</span>
              </div>
              <h2
                className="section-title"
                style={{ marginBottom: 28, marginTop: 10 }}
              >
                Three core <em className="serif-accent">growth pillars.</em>
              </h2>
              <div className="cs-grid">
                {FOCUS_PILLARS.map((p) => (
                  <div key={p.num} className="cred-card">
                    <span className="step-num">{p.num}</span>
                    <h3>{p.title}</h3>
                    <p>{p.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Scroll-Scrubbed Career Timeline */}
        <ScrollTimeline />

        {/* Skills, Education & Languages */}
        <SkillsAndCredentials />

        <FaqAccordion
          eyebrow="QUICK FACTS"
          title="Good to know"
          accent="about working with me."
          items={FAQ_ITEMS}
        />

        <CtaBanner
          heading="Looking for an experienced SEO, ASO & Paid Ads specialist on"
          accent="your team?"
        />
        <SiteFooter />
      </main>
    </>
  );
}
