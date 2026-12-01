"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, Sparkles, TrendingUp, CheckCircle2, Star } from "lucide-react";

interface SearchScenario {
  id: string;
  mode: "seo" | "aeo" | "aso" | "meta";
  activeSubTab: "All" | "AI Mode" | "Apps" | "Ads";
  tabLabel: string;
  query: string;
  siteName: string;
  domain: string;
  serpTitle: string;
  serpSnippet: string;
  rankBadge: string;
  chartTitle: string;
  chartBadge: string;
  xLabels: [string, string, string, string];
  /** Realistic jagged Search Console / Analytics path (not a sterile smooth curve) */
  jaggedLine: string;
  jaggedArea: string;
  secondaryLine?: string;
  tipX: number;
  tipY: number;
  aiCitations?: { title: string; tag: string }[];
  kpis: { label: string; value: string }[];
}

const SCENARIOS: SearchScenario[] = [
  {
    id: "seo",
    mode: "seo",
    activeSubTab: "All",
    tabLabel: "01 · Google SEO",
    query: "technical seo & blog ranking in 20 days",
    siteName: "ProjectTree Infotech",
    domain: "https://projecttreeinfotech.com › blog › seo-strategy",
    serpTitle: "SEO-Friendly Blog Ranking Within 20 Days & Core Pages in 3 Months",
    serpSnippet:
      "Executed On-Page, Off-Page & Technical SEO with keyword clustering, competitor gap analysis, internal linking, and clean XML sitemaps.",
    rankBadge: "Pos #14 → #1",
    chartTitle: "Google Search Console · Organic Clicks & Ranking Hike",
    chartBadge: "Ranked ≤ 20 Days",
    xLabels: ["Day 1", "Day 10", "Day 20", "Month 3"],
    jaggedLine:
      "M10 78 L28 77 L46 74 L64 75 L82 68 L100 64 L118 59 L136 52 L154 55 L172 41 L190 36 L208 28 L226 31 L244 19 L268 10",
    jaggedArea:
      "M10 78 L28 77 L46 74 L64 75 L82 68 L100 64 L118 59 L136 52 L154 55 L172 41 L190 36 L208 28 L226 31 L244 19 L268 10 L268 86 L10 86 Z",
    tipX: 268,
    tipY: 10,
    kpis: [
      { label: "Blog Rank", value: "≤ 20 Days" },
      { label: "Page Rank", value: "≤ 3 Months" },
      { label: "Audit Stack", value: "On + Tech" },
      { label: "Experience", value: "5+ Years" },
    ],
  },
  {
    id: "aeo-geo-llmo",
    mode: "aeo",
    activeSubTab: "AI Mode",
    tabLabel: "02 · AEO / GEO / LLMO",
    query: "how to rank in google ai overviews aeo geo llmo",
    siteName: "AI Overview · Answer Engine Citation",
    domain: "Google AI Overview · ChatGPT · Perplexity",
    serpTitle:
      "Structured Direct-Answer Blocks, Entity Clarity & Clean Technical Crawlability Earn Top AI Citations",
    serpSnippet:
      "Pages with semantic HTML landmarks, 40–60 word direct answers under H2s, hub-and-spoke internal links, and JSON-LD schema get cited first across AI Overviews and LLMs.",
    rankBadge: "AI Cited #1",
    chartTitle: "AEO · GEO · LLMO Visibility & Citation Trajectory",
    chartBadge: "Entity + Schema Ready",
    xLabels: ["Crawl Fix", "Schema", "Entity Hub", "AI Cited"],
    jaggedLine:
      "M10 80 L30 78 L50 75 L70 71 L90 69 L110 61 L130 56 L150 48 L170 42 L190 37 L210 29 L230 22 L250 15 L268 9",
    jaggedArea:
      "M10 80 L30 78 L50 75 L70 71 L90 69 L110 61 L130 56 L150 48 L170 42 L190 37 L210 29 L230 22 L250 15 L268 9 L268 86 L10 86 Z",
    tipX: 268,
    tipY: 9,
    aiCitations: [
      { title: "Direct-Answer AEO Structure", tag: "40–60w blocks" },
      { title: "GEO Entity & Hub-Spoke Links", tag: "Query fan-out" },
      { title: "LLMO JSON-LD & Clean DOM", tag: "Bot parseable" },
    ],
    kpis: [
      { label: "AEO", value: "Direct Ans" },
      { label: "GEO", value: "Entity Hub" },
      { label: "LLMO", value: "JSON-LD" },
      { label: "Indexing", value: "≤ 20 Days" },
    ],
  },
  {
    id: "aso",
    mode: "aso",
    activeSubTab: "Apps",
    tabLabel: "03 · ASO +150%",
    query: "gaming app aso & google app campaign lower cpi",
    siteName: "Google Play · Prelax & Earmarrk",
    domain: "play.google.com › store › apps › gaming-growth",
    serpTitle: "Gaming App Installs +150% While Cutting CPI by 40% to 50%",
    serpSnippet:
      "Store keyword & metadata optimization paired with Google App Campaigns for App Installs, In-App Purchases, and Target ROAS.",
    rankBadge: "+150% Installs",
    chartTitle: "Play Console · Install Hike vs. CPI Drop (-40% to -50%)",
    chartBadge: "+35% Target ROAS",
    xLabels: ["Audit", "ASO Tags", "tCPA", "tROAS Scale"],
    jaggedLine:
      "M10 77 L32 74 L54 70 L76 66 L98 68 L120 57 L142 49 L164 44 L186 38 L208 29 L230 23 L252 14 L268 8",
    jaggedArea:
      "M10 77 L32 74 L54 70 L76 66 L98 68 L120 57 L142 49 L164 44 L186 38 L208 29 L230 23 L252 14 L268 8 L268 86 L10 86 Z",
    secondaryLine:
      "M10 24 L38 27 L66 33 L94 38 L122 45 L150 51 L178 57 L206 64 L234 69 L268 74",
    tipX: 268,
    tipY: 8,
    kpis: [
      { label: "Prelax Lift", value: "+150%" },
      { label: "CPI Drop", value: "40%–50%" },
      { label: "ROAS Lift", value: "+35%" },
      { label: "Earmarrk", value: "+120%" },
    ],
  },
  {
    id: "meta",
    mode: "meta",
    activeSubTab: "Ads",
    tabLabel: "04 · Meta + Search",
    query: "meta b2b lead generation & whatsapp sales ads",
    siteName: "Meta & Google Ads · Full-Funnel ROI",
    domain: "ProjectTree Infotech · Pursuit Industries",
    serpTitle: "Facebook, Instagram & Search Ads for Sales (B2B/B2C), Leads & WhatsApp",
    serpSnippet:
      "Decision-maker targeting, creative split-testing, and Search Ads alignment built for qualified leads and measurable business ROI.",
    rankBadge: "4 Objectives",
    chartTitle: "Paid Acquisition · Qualified Lead & Sales Velocity",
    chartBadge: "B2B + B2C + WhatsApp",
    xLabels: ["Setup", "Creatives", "Targeting", "ROI Scale"],
    jaggedLine:
      "M10 75 L34 73 L58 68 L82 63 L106 60 L130 52 L154 47 L178 40 L202 34 L226 27 L250 18 L268 12",
    jaggedArea:
      "M10 75 L34 73 L58 68 L82 63 L106 60 L130 52 L154 47 L178 40 L202 34 L226 27 L250 18 L268 12 L268 86 L10 86 Z",
    tipX: 268,
    tipY: 12,
    kpis: [
      { label: "Segments", value: "B2B & B2C" },
      { label: "Direct Chat", value: "WhatsApp" },
      { label: "Platforms", value: "FB + IG" },
      { label: "Search", value: "Google Ads" },
    ],
  },
];

export default function GoogleSearchGrowthWidget({
  scrollScenarioIndex,
}: {
  scrollScenarioIndex?: number;
}) {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [typedChars, setTypedChars] = useState(0);
  const [phase, setPhase] = useState<"typing" | "searching" | "hike">("typing");
  const [isPaused, setIsPaused] = useState(false);
  const [manualLock, setManualLock] = useState(false);

  useEffect(() => {
    if (
      typeof scrollScenarioIndex === "number" &&
      !manualLock &&
      scrollScenarioIndex >= 0 &&
      scrollScenarioIndex < SCENARIOS.length
    ) {
      setScenarioIdx(scrollScenarioIndex);
    }
  }, [scrollScenarioIndex, manualLock]);

  const current = SCENARIOS[scenarioIdx];

  useEffect(() => {
    setTypedChars(0);
    setPhase("typing");

    const queryLen = current.query.length;
    let charTimer: ReturnType<typeof setInterval> | null = null;
    let searchTimer: ReturnType<typeof setTimeout> | null = null;
    let nextTimer: ReturnType<typeof setTimeout> | null = null;

    charTimer = setInterval(() => {
      setTypedChars((prev) => {
        if (prev + 1 >= queryLen) {
          if (charTimer) clearInterval(charTimer);
          setPhase("searching");
          searchTimer = setTimeout(() => {
            setPhase("hike");
          }, 320);
          return queryLen;
        }
        return prev + 1;
      });
    }, 26);

    if (!isPaused) {
      nextTimer = setTimeout(() => {
        setManualLock(false);
        setScenarioIdx((prev) => (prev + 1) % SCENARIOS.length);
      }, 6400);
    }

    return () => {
      if (charTimer) clearInterval(charTimer);
      if (searchTimer) clearTimeout(searchTimer);
      if (nextTimer) clearTimeout(nextTimer);
    };
  }, [scenarioIdx, current.query, isPaused]);

  const displayedQuery = current.query.slice(0, typedChars);

  return (
    <div
      className="real-google-card"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Live Google Search, AI Overview AEO/GEO/LLMO, and Growth Hike Simulation"
    >
      {/* Top Authentic Browser Tab Bar */}
      <div className="rg-topbar">
        <div className="gsearch-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="rg-omnibox">
          <span className="rg-lock" aria-hidden="true">🔒</span>
          <span>google.com/search?q={current.id}</span>
        </div>
        <span className="rg-status">
          <span className="live-dot" aria-hidden="true" />
          LIVE
        </span>
      </div>

      {/* Authentic Google Search Bar */}
      <div className={`rg-searchbox ${phase === "searching" ? "is-pressing" : ""}`}>
        <span className="rg-gmark" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18">
            <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5c-.3 1.5-1.1 2.8-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.7z" />
            <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1C3.3 21.3 7.3 24 12 24z" />
            <path fill="#FBBC05" d="M5.3 14.3c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3V6.6H1.3C.5 8.2 0 10 0 12s.5 3.8 1.3 5.4l4-3.1z" />
            <path fill="#EA4335" d="M12 4.7c1.8 0 3.3.6 4.6 1.8l3.4-3.4C17.9 1.2 15.2 0 12 0 7.3 0 3.3 2.7 1.3 6.6l4 3.1c.9-2.9 3.6-5 6.7-5z" />
          </svg>
        </span>

        <div className="rg-query">
          <span>{displayedQuery}</span>
          <span className="gsearch-cursor" aria-hidden="true" />
        </div>

        <span className={`rg-searchbtn ${phase === "searching" ? "is-active" : ""}`} aria-hidden="true">
          <Search size={14} />
        </span>
      </div>

      {/* Authentic Google Sub-Tabs (All | AI Mode | Apps | Ads) */}
      <div className="rg-subtabs" aria-hidden="true">
        {(["All", "AI Mode", "Apps", "Ads"] as const).map((tab) => (
          <span
            key={tab}
            className={`rg-subtab ${current.activeSubTab === tab ? "is-active" : ""}`}
          >
            {tab === "AI Mode" && <Sparkles size={11} />}
            {tab}
          </span>
        ))}
      </div>

      {/* Progress Sweep */}
      <div className="gsearch-scan-track" aria-hidden="true">
        <motion.div
          className="gsearch-scan-fill"
          key={`${scenarioIdx}-${phase}`}
          initial={{ scaleX: phase === "typing" ? 0.14 : 0 }}
          animate={{
            scaleX: phase === "typing" ? 0.45 : phase === "searching" ? 0.94 : 1,
          }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        />
      </div>

      {/* Results + Search Console / Analytics Growth Hike */}
      <div className="rg-stage">
        <AnimatePresence mode="wait">
          {phase !== "hike" ? (
            <motion.div
              key="loading"
              className="gsearch-skeleton"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <div className="skel-row skel-row--sm" />
              <div className="skel-row skel-row--lg" />
              <div className="skel-row skel-row--md" />
              <div className="gsearch-scanning-label">
                {current.mode === "aeo"
                  ? "Generating AI Overview & verifying AEO / GEO / LLMO sources…"
                  : "Fetching Google SERP positions & Search Console growth…"}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Result Block: Google SERP, AI Overview, or Play Store */}
              <div className={`rg-result ${current.mode === "aeo" ? "rg-result--aeo" : ""}`}>
                <div className="rg-result__head">
                  <div className="rg-site">
                    <span className="rg-favicon" aria-hidden="true">
                      {current.mode === "aeo" ? (
                        <Sparkles size={12} color="var(--accent)" />
                      ) : current.mode === "aso" ? (
                        <Star size={12} color="#16A34A" fill="#16A34A" />
                      ) : (
                        "R"
                      )}
                    </span>
                    <div>
                      <div className="rg-sitename">{current.siteName}</div>
                      <div className="rg-cite">{current.domain}</div>
                    </div>
                  </div>

                  <motion.span
                    className="rg-rank-badge"
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.1, type: "spring", stiffness: 260 }}
                  >
                    <TrendingUp size={11} />
                    {current.rankBadge}
                  </motion.span>
                </div>

                <div className="rg-title">{current.serpTitle}</div>
                <p className="rg-snippet">{current.serpSnippet}</p>

                {current.aiCitations && (
                  <div className="rg-ai-citations">
                    {current.aiCitations.map((c) => (
                      <div key={c.title} className="rg-ai-cite-pill">
                        <CheckCircle2 size={11} color="#16A34A" />
                        <span>{c.title}</span>
                        <em>{c.tag}</em>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Search Console / Play Console Jagged Growth Hike Chart */}
              <div className="rg-console">
                <div className="rg-console__head">
                  <span>{current.chartTitle}</span>
                  <strong>{current.chartBadge}</strong>
                </div>

                <svg viewBox="0 0 280 94" className="rg-svg" aria-hidden="true">
                  <defs>
                    <linearGradient id={`rgGrad-${current.id}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#1A73E8" stopOpacity="0.24" />
                      <stop offset="100%" stopColor="#1A73E8" stopOpacity="0.0" />
                    </linearGradient>
                    <linearGradient id={`rgOrange-${current.id}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.26" />
                      <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>

                  <line x1="10" y1="22" x2="268" y2="22" className="rg-grid" />
                  <line x1="10" y1="52" x2="268" y2="52" className="rg-grid" />
                  <line x1="10" y1="84" x2="268" y2="84" className="rg-grid" />

                  <motion.path
                    d={current.jaggedArea}
                    fill={
                      current.mode === "seo"
                        ? `url(#rgGrad-${current.id})`
                        : `url(#rgOrange-${current.id})`
                    }
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.55, delay: 0.14 }}
                  />

                  {current.secondaryLine && (
                    <motion.path
                      d={current.secondaryLine}
                      fill="none"
                      stroke="#64748B"
                      strokeWidth="2"
                      strokeDasharray="4 4"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.85, ease: "easeOut" }}
                    />
                  )}

                  <motion.path
                    d={current.jaggedLine}
                    fill="none"
                    stroke={current.mode === "seo" ? "#1A73E8" : "var(--accent)"}
                    strokeWidth="2.6"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  />

                  <motion.circle
                    cx={current.tipX}
                    cy={current.tipY}
                    r="4.5"
                    fill={current.mode === "seo" ? "#1A73E8" : "var(--accent)"}
                    stroke="#FFFFFF"
                    strokeWidth="2"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.78, type: "spring", stiffness: 300 }}
                  />
                </svg>

                <div className="rg-xlabels">
                  {current.xLabels.map((lbl) => (
                    <span key={lbl}>{lbl}</span>
                  ))}
                </div>
              </div>

              {/* 4 Verified Outcome Chips */}
              <div className="rg-kpis">
                {current.kpis.map((k, idx) => (
                  <motion.div
                    key={k.label}
                    className="rg-kpi"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.14 + idx * 0.05 }}
                  >
                    <strong>{k.value}</strong>
                    <span>{k.label}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Scenario Switcher Buttons */}
      <div className="gsearch-tabs" role="tablist" aria-label="Search and AI growth modes">
        {SCENARIOS.map((sc, idx) => (
          <button
            key={sc.id}
            type="button"
            role="tab"
            aria-selected={scenarioIdx === idx}
            className={`gsearch-tab ${scenarioIdx === idx ? "is-active" : ""}`}
            onClick={() => {
              setManualLock(true);
              setScenarioIdx(idx);
            }}
          >
            {sc.tabLabel}
          </button>
        ))}
      </div>
    </div>
  );
}
