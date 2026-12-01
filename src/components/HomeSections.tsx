"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  CASE_STUDIES,
  RAM_PROFILE,
  SERVICES_DATA,
  WHO_I_HELP,
} from "@/data/ramPortfolio";
import { BLOG_POSTS } from "@/data/blogPosts";

export default function HomeSections() {
  const featuredWork = CASE_STUDIES.slice(0, 3);
  const featuredPosts = BLOG_POSTS.slice(0, 3);

  return (
    <>
      {/* 1. WHAT I DO — Numbered Interactive Services Overview */}
      <section className="home-services" id="services-overview">
        <div className="container">
          <motion.div
            className="section-head"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <div>
              <div className="eyebrow">
                <span>WHAT I DO</span>
              </div>
              <h2 className="section-title">
                Channels engineered for{" "}
                <em className="serif-accent">pipeline &amp; installs.</em>
              </h2>
            </div>
            <Link href="/services" className="outline-btn">
              All services →
            </Link>
          </motion.div>

          <div className="service-list-cards">
            {SERVICES_DATA.map((srv, idx) => (
              <motion.div
                key={srv.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42, delay: idx * 0.05 }}
              >
                <Link
                  href={`/services#${srv.id}`}
                  className="service-row-card"
                >
                  <span className="service-row-card__num">{srv.num}</span>
                  <div>
                    <div className="service-row-card__title-wrap">
                      <h3>{srv.title}</h3>
                      {srv.badge && (
                        <span className="start-badge">{srv.badge}</span>
                      )}
                    </div>
                    <p>{srv.shortDesc}</p>
                  </div>
                  <span className="service-row-card__arrow">Explore →</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. WHO I HELP — High-Contrast Dark Section */}
      <section className="who-band">
        <div className="container who-grid">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <div className="eyebrow eyebrow--light">
              <span>WHO I HELP</span>
            </div>
            <h2
              className="section-title"
              style={{ color: "var(--on-night)", marginBottom: 16 }}
            >
              Built for teams who measure{" "}
              <em className="serif-accent">real acquisition ROI.</em>
            </h2>
            <p
              style={{
                color: "rgba(245, 241, 234, 0.75)",
                margin: "0 0 24px",
                fontSize: 15.5,
              }}
            >
              Whether scaling a gaming title&apos;s Google App Campaigns or
              ranking a commercial B2B website within 90 days, every action ties
              to measurable outcomes.
            </p>
            <Link href="/contact" className="btn btn--accent">
              Talk about your growth goals →
            </Link>
          </motion.div>

          <ul className="who-list">
            {WHO_I_HELP.map((item, idx) => (
              <motion.li
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.42, delay: idx * 0.06 }}
              >
                <span className="who-check" aria-hidden="true">
                  ✓
                </span>
                <span>{item}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. RECENT WORK PREVIEW */}
      <section className="work-section" style={{ borderTop: 0 }}>
        <div className="container">
          <motion.div
            className="section-head"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <div>
              <div className="eyebrow">
                <span>RECENT WORK</span>
              </div>
              <h2 className="section-title">
                Proof across{" "}
                <em className="serif-accent">SEO, ASO &amp; Paid Ads.</em>
              </h2>
            </div>
            <Link href="/portfolio" className="outline-btn">
              Full scroll-tracked portfolio →
            </Link>
          </motion.div>

          <div className="cs-grid">
            {featuredWork.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <Link
                  href="/portfolio#work"
                  className="cs-card"
                  style={{ height: "100%" }}
                >
                  <div
                    className={`cs-card__visual ${
                      item.variant === "dark" ? "cs-visual--dark" : ""
                    }`}
                  >
                    <div className="cs-spark">
                      <span className="cs-spark__badge">{item.badge}</span>
                      <div className="cs-spark__big">{item.heroStat}</div>
                      <div className="cs-spark__sub">{item.heroSub}</div>
                    </div>
                  </div>
                  <div className="cs-card__body">
                    <div className="cs-pills">
                      {item.channelLabels.map((lbl) => (
                        <span key={lbl} className="cs-pill">
                          {lbl}
                        </span>
                      ))}
                    </div>
                    <h3>{item.title}</h3>
                    <p className="cs-metric">{item.metric}</p>
                    <p className="cs-desc">{item.summary}</p>
                    <span className="cs-cta">Explore in portfolio →</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ABOUT ME PREVIEW BAND */}
      <section className="alt-band">
        <div className="container about-preview-grid">
          <motion.div
            className="monogram-card"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
          >
            <div className="proof-card__top" style={{ marginBottom: 0 }}>
              <span className="live-dot" aria-hidden="true" />
              <span
                className="proof-card__label"
                style={{ color: "rgba(245, 241, 234, 0.72)" }}
              >
                OPEN FOR ROLES &amp; GROWTH PROJECTS
              </span>
            </div>

            <div className="monogram-card__wm" aria-hidden="true">
              RP.
            </div>

            <div className="monogram-card__meta">
              <strong>{RAM_PROFILE.name}</strong>
              <span>
                {RAM_PROFILE.role} · MCA &amp; BCA · Kurnool, Andhra Pradesh
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            <div className="eyebrow">
              <span>ABOUT ME</span>
            </div>
            <h2 className="section-title" style={{ marginBottom: 16 }}>
              Computer science roots,{" "}
              <em className="serif-accent">performance marketing craft.</em>
            </h2>
            <p style={{ color: "var(--muted)", margin: "0 0 12px" }}>
              {RAM_PROFILE.summary}
            </p>
            <ul className="about-bullets">
              <li>
                <strong>Technical Foundation:</strong> Master (MCA) &amp;
                Bachelor (BCA) of Computer Application.
              </li>
              <li>
                <strong>5+ Years Experience:</strong> ProjectTree Infotech,
                Pursuit Industries, Earmarrk, Prelax Infotech &amp; ForeFront
                Infotech.
              </li>
              <li>
                <strong>App Growth Track Record:</strong> +150% installs &amp;
                40%–50% lower CPI with +35% ROAS lift.
              </li>
              <li>
                <strong>Rapid Organic Search:</strong> Blogs ranked on Google
                within 20 days; pages within 3 months.
              </li>
              <li>
                <strong>Languages:</strong> {RAM_PROFILE.languages.join(", ")}.
              </li>
            </ul>
            <Link href="/about" className="btn btn--dark">
              More about me →
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 5. FROM THE BLOG — Real SEO, ASO & Paid Ads Articles */}
      <section className="blog-section">
        <div className="container">
          <motion.div
            className="section-head"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <div>
              <div className="eyebrow">
                <span>FROM THE BLOG</span>
              </div>
              <h2 className="section-title">
                Playbooks from{" "}
                <em className="serif-accent">real campaigns.</em>
              </h2>
            </div>
            <Link href="/blog" className="outline-btn">
              All blog posts →
            </Link>
          </motion.div>

          <div className="blog-grid">
            {featuredPosts.map((post, idx) => (
              <motion.div
                key={post.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="blog-card"
                  style={{ height: "100%" }}
                >
                  <div className="blog-card__thumb">
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        letterSpacing: "0.12em",
                        opacity: 0.72,
                      }}
                    >
                      {post.category.toUpperCase()}
                    </span>
                    <span className="blog-card__metric">{post.heroMetric}</span>
                  </div>
                  <div className="blog-card__body">
                    <div className="blog-meta">
                      {post.category} · {post.dateLabel} · {post.readTime}
                    </div>
                    <h3>{post.title}</h3>
                    <p>{post.excerpt}</p>
                    <span className="blog-read">Read guide →</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
