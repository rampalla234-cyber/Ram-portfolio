"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

const SUMMARY_CARDS = [
  { num: "5+ yrs", label: "Hands-on SEO, ASO & Paid Growth since 2019" },
  { num: "150%+", label: "Peak App Install lift at Prelax Infotech" },
  { num: "120%+", label: "Gaming App Install lift at Earmarrk" },
  { num: "40–50%", label: "CPI reduction via continuous campaign tuning" },
  { num: "20 days", label: "Fastest Google blog ranking turnaround" },
  { num: "+35%", label: "ROAS improvement on Google App Campaigns" },
];

const VELOCITY_BARS = [
  { val: "+150%", label: "Prelax Installs", height: 92, accent: true },
  { val: "+120%", label: "Earmarrk Installs", height: 76, accent: true },
  { val: "-50%", label: "CPI Drop", height: 58, accent: false },
  { val: "+35%", label: "Prelax ROAS", height: 48, accent: false },
  { val: "+30%", label: "Earmarrk ROAS", height: 44, accent: false },
  { val: "20d", label: "Blog Rank", height: 85, accent: true },
  { val: "90d", label: "Page Rank", height: 66, accent: false },
];

const CHART_POINTS = [
  {
    cx: 40,
    cy: 165,
    r: 5.5,
    accent: true,
    at: 0.05,
    tip: "Baseline: Initial App Store & Ad setup",
  },
  {
    cx: 215,
    cy: 126,
    r: 5.5,
    accent: true,
    at: 0.36,
    tip: "ASO Metadata + Keyword tuning",
  },
  {
    cx: 385,
    cy: 64,
    r: 5.5,
    accent: true,
    at: 0.68,
    tip: "Earmarrk: +120% Installs · +30% ROAS",
  },
  {
    cx: 535,
    cy: 28,
    r: 6.5,
    accent: true,
    at: 0.94,
    tip: "Prelax: +150% Installs · +35% ROAS",
  },
  {
    cx: 40,
    cy: 60,
    r: 5,
    accent: false,
    at: 0.05,
    tip: "Starting CPI baseline (100%)",
  },
  {
    cx: 535,
    cy: 162,
    r: 5.5,
    accent: false,
    at: 0.94,
    tip: "Optimized CPI: -40% to -50% lower",
  },
];

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Technical SEO & LLMO Health",
    desc: "Resolve crawl errors, optimize XML sitemaps, tighten URL structures, and ensure clean semantic HTML & site speed for bots and LLMs.",
  },
  {
    num: "02",
    title: "Keyword, Entity & ASO Mapping",
    desc: "Competitor gap analysis, query fan-out entity clusters (GEO), store keyword metadata (ASO), and non-cannibalizing landing structures.",
  },
  {
    num: "03",
    title: "AEO Content & Authority",
    desc: "SEO blogs ranking in ≤ 20 days with 40–60 word direct answers (AEO), internal hub-and-spoke links, JSON-LD schema & white-hat backlinks.",
  },
  {
    num: "04",
    title: "Paid Scale & Event Analytics",
    desc: "Google App & Search Ads + Meta B2B/B2C funnels tuned continuously against CPI, CPA, retention, and Target ROAS.",
  },
];

function ScrollChartDot({
  pt,
  progress,
  onSelect,
}: {
  pt: (typeof CHART_POINTS)[number];
  progress: ReturnType<typeof useSpring>;
  onSelect: (tip: string) => void;
}) {
  const start = Math.max(0, pt.at - 0.08);
  const end = Math.min(1, pt.at + 0.04);
  const opacity = useTransform(progress, [start, end], [0, 1]);
  const scale = useTransform(progress, [start, end], [0.2, 1]);

  return (
    <motion.circle
      cx={pt.cx}
      cy={pt.cy}
      r={pt.r}
      className={`pt ${pt.accent ? "pt--accent" : "pt--cpi"}`}
      style={{
        opacity,
        scale,
        transformOrigin: `${pt.cx}px ${pt.cy}px`,
      }}
      onMouseEnter={() => onSelect(pt.tip)}
      onClick={() => onSelect(pt.tip)}
    />
  );
}

export default function ScrollDataViz() {
  const chartRef = useRef<HTMLDivElement>(null);
  const processRef = useRef<HTMLDivElement>(null);
  const [activeTip, setActiveTip] = useState<string>(
    "Hover or tap any milestone point to inspect campaign impact"
  );

  // Scroll-scrubbed SVG curve drawing
  const { scrollYProgress: chartProgress } = useScroll({
    target: chartRef,
    offset: ["start 85%", "center 45%"],
  });
  const smoothCurve = useSpring(chartProgress, {
    stiffness: 100,
    damping: 24,
  });
  const areaOpacity = useTransform(smoothCurve, [0.2, 1], [0, 1]);

  // Scroll-scrubbed process progress rail
  const { scrollYProgress: processProgress } = useScroll({
    target: processRef,
    offset: ["start 80%", "end 55%"],
  });
  const smoothRail = useSpring(processProgress, {
    stiffness: 120,
    damping: 26,
  });

  return (
    <section className="seo-section" id="seo-aso">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
        >
          <div>
            <div className="eyebrow">
              <span>SEO · AEO · GEO · LLMO &amp; ASO ENGINE</span>
            </div>
            <h2 className="section-title">
              I help brands rank on{" "}
              <em className="serif-accent">Google, AI Search &amp; App Stores.</em>
            </h2>
          </div>
          <p className="section-note">
            Blending computer science foundations (MCA &amp; BCA) with 5+ years of
            technical SEO, AEO/GEO/LLMO structuring, ASO metadata engineering,
            and paid acquisition analytics.
          </p>
        </motion.div>

        {/* 6 Summary Stat Cards */}
        <div className="summary-grid">
          {SUMMARY_CARDS.map((card, i) => (
            <motion.div
              key={card.label}
              className="summary-card"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              whileHover={{ y: -3 }}
            >
              <span className="summary-card__num">{card.num}</span>
              <span className="summary-card__label">{card.label}</span>
            </motion.div>
          ))}
        </div>

        {/* Scroll-Scrubbed Charts */}
        <div className="viz-grid">
          <div className="viz-card" ref={chartRef}>
            <div className="viz-card__head">
              <div>
                <span className="viz-eyebrow">SCROLL-SCRUBBED CURVE</span>
                <h3>Install Volume vs. Cost Per Install (CPI)</h3>
              </div>
              <span className="viz-pill">Prelax &amp; Earmarrk</span>
            </div>

            <div className="svg-chart-wrap">
              <svg
                className="growth-svg"
                viewBox="0 0 560 220"
                role="img"
                aria-label="Scroll-drawn chart showing app installs climbing +150% while CPI drops 40% to 50%"
              >
                <g className="chart-grid">
                  <line x1="40" y1="30" x2="535" y2="30" />
                  <line x1="40" y1="80" x2="535" y2="80" />
                  <line x1="40" y1="130" x2="535" y2="130" />
                  <line x1="40" y1="180" x2="535" y2="180" />
                </g>

                <defs>
                  <linearGradient id="orangeArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
                  </linearGradient>
                </defs>

                <motion.path
                  d="M40 165 C140 155, 220 125, 310 92 C400 58, 470 42, 535 28 L535 180 L40 180 Z"
                  fill="url(#orangeArea)"
                  style={{ opacity: areaOpacity }}
                />

                {/* Install Growth Line drawn smoothly as you scroll */}
                <motion.path
                  d="M40 165 C140 155, 220 125, 310 92 C400 58, 470 42, 535 28"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="3.4"
                  strokeLinecap="round"
                  style={{ pathLength: smoothCurve }}
                />

                {/* CPI Drop Line */}
                <motion.path
                  d="M40 60 C140 72, 220 96, 310 122 C400 144, 470 154, 535 162"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeDasharray="6 5"
                  strokeLinecap="round"
                  style={{ pathLength: smoothCurve, color: "var(--ink)" }}
                />

                <g>
                  {CHART_POINTS.map((pt, idx) => (
                    <ScrollChartDot
                      key={idx}
                      pt={pt}
                      progress={smoothCurve}
                      onSelect={setActiveTip}
                    />
                  ))}
                </g>

                <g className="chart-labels">
                  <text x="40" y="204">
                    Audit
                  </text>
                  <text x="195" y="204">
                    ASO + Keywords
                  </text>
                  <text x="355" y="204">
                    Creative Testing
                  </text>
                  <text x="492" y="204">
                    Scale Phase
                  </text>
                </g>
              </svg>
              <div className="chart-tooltip">{activeTip}</div>
            </div>

            <div className="viz-legend">
              <span>
                <i className="swatch swatch--accent" /> App Installs (+120% to
                +150%+)
              </span>
              <span>
                <i className="swatch swatch--cpi" /> Cost Per Install (-40% to
                -50%)
              </span>
            </div>
          </div>

          {/* Animated Velocity Bar Chart */}
          <div className="viz-card">
            <div className="viz-card__head">
              <div>
                <span className="viz-eyebrow">CHANNEL VELOCITY</span>
                <h3>SEO Speed &amp; Paid ROAS Benchmarks</h3>
              </div>
              <span className="viz-pill">2019 – Present</span>
            </div>

            <div className="bar-chart">
              {VELOCITY_BARS.map((bar, idx) => (
                <div key={bar.label} className="bar-col">
                  <span className="bar-col__val">{bar.val}</span>
                  <motion.div
                    className={`bar-col__fill ${
                      bar.accent ? "bar-col__fill--accent" : ""
                    }`}
                    style={{ height: `${bar.height}%` }}
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{
                      duration: 0.65,
                      delay: idx * 0.07,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                  <span className="bar-col__lbl">{bar.label}</span>
                </div>
              ))}
            </div>

            <p className="viz-footnote">
              Documented metrics across ProjectTree Infotech, Earmarrk, and Prelax
              Infotech.
            </p>
          </div>
        </div>

        {/* 4-Step Execution Playbook with Scroll-Tracked Progress Rule */}
        <div className="process-wrap" ref={processRef} id="process">
          <div className="process-header">
            <div className="eyebrow">
              <span>EXECUTION PLAYBOOK</span>
            </div>
            <h3>
              How I take a website or app from invisible to compounding ROI
            </h3>
          </div>

          <div className="process-rail" aria-hidden="true">
            <motion.div
              className="process-rail__fill"
              style={{ scaleX: smoothRail }}
            />
          </div>

          <div className="steps-grid">
            {PROCESS_STEPS.map((step, idx) => (
              <motion.div
                key={step.num}
                className="step-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <span className="step-num">{step.num}</span>
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
