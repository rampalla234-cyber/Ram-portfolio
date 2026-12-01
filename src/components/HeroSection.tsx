"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { RAM_PROFILE } from "@/data/ramPortfolio";
import GoogleSearchGrowthWidget from "@/components/GoogleSearchGrowthWidget";

const TICKER_ITEMS = [
  "ON-PAGE & TECHNICAL SEO",
  "AEO · GEO · LLMO CITATIONS",
  "APP STORE OPTIMIZATION (ASO)",
  "+150% APP INSTALLS",
  "-40% TO -50% CPI",
  "GOOGLE APP CAMPAIGNS",
  "META B2B & B2C ADS",
  "20-DAY GOOGLE RANKING",
  "+35% TARGET ROAS",
];

function VelocityTicker() {
  const baseX = useMotionValue(0);
  const isHovered = useRef(false);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 55,
    stiffness: 260,
  });
  const velocityFactor = useTransform(
    smoothVelocity,
    [-2500, 0, 2500],
    [-1.1, 0, 1.1]
  );
  const skewX = useTransform(smoothVelocity, [-2500, 0, 2500], [-1.5, 0, 1.5]);
  const directionFactor = useRef(1);

  useAnimationFrame((_, delta) => {
    if (isHovered.current) return;
    const vf = velocityFactor.get();
    if (vf < -0.05) {
      directionFactor.current = -1;
    } else if (vf > 0.05) {
      directionFactor.current = 1;
    }
    // Calm, comfortable reading speed (~29s per loop) with gentle scroll boost
    let moveBy = directionFactor.current * -1.75 * (delta / 1000);
    moveBy += directionFactor.current * moveBy * Math.min(1.2, Math.abs(vf));
    let next = baseX.get() + moveBy;
    if (next <= -50) next = 0;
    if (next > 0) next = -50;
    baseX.set(next);
  });

  const xPercent = useTransform(baseX, (v) => `${v}%`);

  return (
    <div
      className="ticker-band"
      aria-hidden="true"
      onMouseEnter={() => {
        isHovered.current = true;
      }}
      onMouseLeave={() => {
        isHovered.current = false;
      }}
    >
      <motion.div
        className="ticker-track"
        style={{ x: xPercent, skewX }}
      >
        {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
          <span key={idx} style={{ display: "inline-flex", alignItems: "center", gap: 24 }}>
            <span>{item}</span>
            <span className="dot">●</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const [scrollScenarioIndex, setScrollScenarioIndex] = useState<number | undefined>(
    undefined
  );
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Trigger AEO/GEO/LLMO simulation automatically when user begins scrolling the hero
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (v > 0.16 && v < 0.72) {
      setScrollScenarioIndex(1);
    } else if (v <= 0.04) {
      setScrollScenarioIndex(undefined);
    }
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
  });

  // Gentle scroll parallax so headline never clips under sticky header at top
  const titleY = useTransform(smoothScroll, [0, 1], [0, -24]);
  const titleOpacity = useTransform(smoothScroll, [0, 0.9], [1, 0.35]);
  const cardY = useTransform(smoothScroll, [0, 1], [0, 42]);
  const cardRotate = useTransform(smoothScroll, [0, 1], [0, -1.5]);
  const orbY = useTransform(smoothScroll, [0, 1], [0, 120]);
  const orbScale = useTransform(smoothScroll, [0, 1], [1, 1.24]);

  return (
    <section className="page-hero" id="hero" ref={heroRef}>
      <motion.div
        className="hero-ambient"
        aria-hidden="true"
        style={{ y: orbY, scale: orbScale }}
      />

      <div className="container hero-grid">
        <motion.div style={{ y: titleY, opacity: titleOpacity }}>
          <div className="eyebrow">
            <span>
              {RAM_PROFILE.name.toUpperCase()} · SEO, AEO, GEO &amp; ASO SPECIALIST
            </span>
          </div>

          <h1 className="hero-title">
            <span className="line-mask">
              <motion.span
                className="line-inner"
                initial={{ y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.06 }}
              >
                Search, AI &amp; apps
              </motion.span>
            </span>
            <span className="line-mask">
              <motion.span
                className="line-inner"
                initial={{ y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.16 }}
              >
                that drive{" "}
                <em className="serif-accent scribble-wrap">
                  real ROI.
                  <svg
                    className="scribble"
                    viewBox="0 0 360 22"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <motion.path
                      d="M4 16.5C82 6.5 232 4.5 356 13.5"
                      stroke="currentColor"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.9, delay: 0.55, ease: "easeOut" }}
                    />
                  </svg>
                </em>
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="hero-lead"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.35 }}
          >
            I&apos;m <strong>{RAM_PROFILE.name}</strong> — a Digital Marketing
            Executive with <strong>5+ years</strong> ranking websites on Google
            (<strong>20-day blogs</strong>, <strong>3-month pages</strong>),
            structuring content for <strong>AEO / GEO / LLMO</strong> AI
            citations, and scaling apps by <strong>150%+ installs</strong> with{" "}
            <strong>40%–50% lower CPI</strong>.
          </motion.p>

          <motion.div
            className="hero-cta-row"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.42 }}
          >
            <Link href="/contact" className="btn btn--accent">
              Book a consultation →
            </Link>
            <Link href="/portfolio" className="outline-btn">
              View case studies
            </Link>
            <Link href="/resume" className="outline-btn">
              Resume / CV
            </Link>
          </motion.div>

          <motion.div
            className="pf-facts"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.48 }}
          >
            <span className="fact-pill">SEO · AEO · GEO · LLMO</span>
            <span className="fact-pill">20-Day Google Blog Rank</span>
            <span className="fact-pill">+150% App Installs · -50% CPI</span>
            <span className="fact-pill">Google &amp; Meta Ads</span>
            <a href="#impact" className="fact-pill fact-pill--dark">
              Start scroll journey ↓
            </a>
          </motion.div>
        </motion.div>

        {/* Parallax Google Search -> Growth Hike Simulation */}
        <motion.aside
          aria-label="Live Google Search, AEO, GEO and LLMO Growth Hike showcase"
          style={{ y: cardY, rotate: cardRotate }}
          initial={{ opacity: 0, y: 28, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <GoogleSearchGrowthWidget scrollScenarioIndex={scrollScenarioIndex} />
        </motion.aside>
      </div>

      <VelocityTicker />
    </section>
  );
}
