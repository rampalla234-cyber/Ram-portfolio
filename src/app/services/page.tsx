import type { Metadata } from "next";
import Link from "next/link";
import HeaderNav from "@/components/HeaderNav";
import PageBreadcrumbs from "@/components/PageBreadcrumbs";
import FaqAccordion from "@/components/FaqAccordion";
import CtaBanner from "@/components/CtaBanner";
import SiteFooter from "@/components/SiteFooter";
import {
  FAQ_ITEMS,
  MICRO_SERVICES,
  RAM_PROFILE,
  SERVICES_DATA,
  WHY_WORK_ITEMS,
} from "@/data/ramPortfolio";

export const metadata: Metadata = {
  title: "Services | Ram Palla — SEO, AEO, GEO, ASO, Google Ads & Meta Ads",
  description:
    "Full-funnel SEO, AEO/GEO/LLMO, App Store Optimization, Google App & Search Campaigns, Meta B2B/B2C & WhatsApp Ads, and analytics reporting by Ram Palla.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <HeaderNav />
      <main id="top">
        <section className="inner-hero">
          <div className="container">
            <PageBreadcrumbs items={[{ label: "Services" }]} />
            <div className="eyebrow">
              <span>SERVICES · SEO, ASO &amp; PAID GROWTH</span>
            </div>
            <h1 className="inner-hero__title">
              Digital marketing built for{" "}
              <em className="serif-accent">rankings, installs &amp; ROI.</em>
            </h1>
            <p className="inner-hero__sub">
              Every service is backed by 5+ years of hands-on execution across
              search, app stores, Google App Campaigns, and Meta Ads.
            </p>

            <div className="anchor-pills">
              <a href="#seo" className="anchor-pill">
                01 · SEO
              </a>
              <a href="#aso" className="anchor-pill">
                02 · ASO
              </a>
              <a href="#google-ads" className="anchor-pill">
                03 · Google App &amp; Search Ads
              </a>
              <a href="#meta-ads" className="anchor-pill">
                04 · Meta Ads
              </a>
              <a href="#social-analytics" className="anchor-pill">
                05 · Social &amp; Analytics
              </a>
              <a href="#micro-services" className="anchor-pill">
                Audits &amp; Sprints
              </a>
              <a href="#faq" className="anchor-pill">
                FAQ
              </a>
            </div>
          </div>
        </section>

        {/* Numbered Deep-Dive Service Blocks */}
        <section className="container services-deep-list">
          {SERVICES_DATA.map((srv) => (
            <article key={srv.id} id={srv.id} className="service-deep-card">
              <div>
                <div className="service-deep-card__head">
                  <span className="service-deep-card__num">{srv.num}</span>
                  {srv.badge && <span className="start-badge">{srv.badge}</span>}
                </div>
                <h2>{srv.title}</h2>
                {srv.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}

                <div className="tools-heading">TOOLS &amp; PLATFORMS</div>
                <div className="tools-wrap">
                  {srv.tools.map((tool) => (
                    <span key={tool} className="tool-pill">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="service-deliverables">
                <h3>WHAT YOU GET</h3>
                <ul>
                  {srv.deliverables.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
                <div className="best-for-box">
                  <strong>Best for:</strong> {srv.bestFor}
                </div>
                <div style={{ marginTop: 14 }}>
                  <Link
                    href="/portfolio#work"
                    style={{
                      fontSize: 13.5,
                      fontWeight: 600,
                      color: "var(--accent-ink)",
                    }}
                  >
                    See related case study →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </section>

        {/* Secondary Micro-Services Band */}
        <section className="alt-band" id="micro-services">
          <div className="container">
            <div className="section-head">
              <div>
                <div className="eyebrow">
                  <span>ALSO AVAILABLE ON REQUEST</span>
                </div>
                <h2 className="section-title">
                  Need something <em className="serif-accent">smaller?</em>
                </h2>
              </div>
              <a
                href={RAM_PROFILE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--whatsapp"
              >
                Ask on WhatsApp →
              </a>
            </div>

            <div className="micro-grid">
              {MICRO_SERVICES.map((ms) => (
                <a
                  key={ms.title}
                  href={`${RAM_PROFILE.whatsappHref}?text=${encodeURIComponent(ms.whatsappMsg)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="micro-card"
                >
                  <div>
                    <h3>{ms.title}</h3>
                    <p>{ms.desc}</p>
                  </div>
                  <span className="micro-card__link">Ask about this ↗</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Why Work With Me */}
        <section className="seo-section" style={{ paddingBottom: 40 }}>
          <div className="container">
            <div className="section-head">
              <div>
                <div className="eyebrow">
                  <span>WHY WORK WITH ME</span>
                </div>
                <h2 className="section-title">
                  Built on <em className="serif-accent">execution, not fluff.</em>
                </h2>
              </div>
            </div>

            <div className="steps-grid">
              {WHY_WORK_ITEMS.map((item) => (
                <div key={item.num} className="step-card">
                  <span className="step-num">{item.num}</span>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <FaqAccordion
          eyebrow="SERVICES FAQ"
          title="Common questions"
          accent="before we start."
          items={FAQ_ITEMS}
        />

        <CtaBanner
          heading="Not sure which channel to prioritize? Start with a"
          accent="conversation."
        />
        <SiteFooter />
      </main>
    </>
  );
}
