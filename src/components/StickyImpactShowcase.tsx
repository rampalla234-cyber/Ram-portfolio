"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { FEATURED_CHAPTERS } from "@/data/ramPortfolio";

export default function StickyImpactShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const [activeChapter, setActiveChapter] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const smoothTrack = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
  });

  useMotionValueEvent(scrollYProgress, "change", (val) => {
    if (val < 0.34) {
      setActiveChapter(0);
    } else if (val < 0.68) {
      setActiveChapter(1);
    } else {
      setActiveChapter(2);
    }
  });

  const current = FEATURED_CHAPTERS[activeChapter];

  const jumpToChapter = (idx: number) => {
    setActiveChapter(idx);
    cardRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  return (
    <section className="pf-feature-wrap" id="impact">
      <div className="container">
        <div className="pf-feature" ref={containerRef}>
          <div className="pf-feature__glow" aria-hidden="true" />

          <div className="pf-feature__split">
            {/* Sticky Left Column synced to scroll progress */}
            <div className="pf-feature__sticky">
              <div className="eyebrow eyebrow--light">
                <span>SCROLL-TRACKED PERFORMANCE · 0{activeChapter + 1}/03</span>
              </div>

              <h2 className="pf-feature__heading">
                Real growth across{" "}
                <em className="serif-accent">app stores &amp; search.</em>
              </h2>

              <AnimatePresence mode="wait">
                <motion.p
                  key={current.id}
                  className="pf-feature__sub"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <strong>{current.company}</strong> — {current.subtitle}
                </motion.p>
              </AnimatePresence>

              {/* Dynamic Stat Trio */}
              <div className="pf-f-stats">
                {current.stats.map((st, idx) => (
                  <motion.div
                    key={`${current.id}-${idx}`}
                    className="pf-stat-box"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28, delay: idx * 0.05 }}
                  >
                    <span className="pf-stat-num">{st.value}</span>
                    <span className="pf-stat-lbl">{st.label}</span>
                  </motion.div>
                ))}
              </div>

              {/* Animated Comparison Bars */}
              <div className="pf-f-bars">
                {current.bars.map((bar, idx) => (
                  <div key={`${current.id}-bar-${idx}`} className="pf-bar-row">
                    <div className="pf-bar-meta">
                      <span>{bar.label}</span>
                      <strong>{bar.valueText}</strong>
                    </div>
                    <div className="pf-bar-track">
                      <motion.div
                        className={`pf-bar-fill ${
                          bar.hot ? "pf-bar-fill--hot" : ""
                        }`}
                        initial={{ width: "0%" }}
                        animate={{ width: `${bar.percent}%` }}
                        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Live Scroll-Track Progress Rail */}
              <div className="scroll-chapter-progress">
                <span>TRACK PROGRESS</span>
                <div className="scroll-chapter-progress__rail">
                  <motion.div
                    className="scroll-chapter-progress__fill"
                    style={{ scaleX: smoothTrack }}
                  />
                </div>
              </div>

              <div className="chapter-dots" role="tablist" aria-label="Impact chapters">
                {FEATURED_CHAPTERS.map((chap) => (
                  <button
                    key={chap.id}
                    type="button"
                    role="tab"
                    aria-selected={activeChapter === chap.id}
                    className={`chapter-pill ${
                      activeChapter === chap.id ? "is-active" : ""
                    }`}
                    onClick={() => jumpToChapter(chap.id)}
                  >
                    0{chap.id + 1} · {chap.company}
                  </button>
                ))}
              </div>
            </div>

            {/* Scrolling Right Column: 3 Narrative Chapters */}
            <div className="pf-feature__chapters">
              {FEATURED_CHAPTERS.map((chap, idx) => {
                const isActive = activeChapter === idx;
                return (
                  <motion.article
                    key={chap.id}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    className={`chapter-card ${isActive ? "is-active" : ""}`}
                    animate={{
                      scale: isActive ? 1 : 0.975,
                      opacity: isActive ? 1 : 0.56,
                    }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                  >
                    <div className="chapter-card__head">
                      <span className="chapter-badge">
                        {chap.period} · {chap.company.toUpperCase()}
                      </span>
                      <span className="chapter-tag">{chap.role}</span>
                    </div>
                    <h3>{chap.headline}</h3>
                    <div className="chapter-grid">
                      <div>
                        <h4>The challenge</h4>
                        <p>{chap.challenge}</p>
                      </div>
                      <div>
                        <h4>What I executed</h4>
                        <ul>
                          {chap.actions.map((act, i) => (
                            <li key={i}>{act}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="chapter-result">
                      <strong>Verified outcome:</strong> {chap.result}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
