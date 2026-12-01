"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { EXPERIENCE_TIMELINE } from "@/data/ramPortfolio";

export default function ScrollTimeline() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start center", "end center"],
  });

  const smoothSpine = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 26,
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = Math.min(
      EXPERIENCE_TIMELINE.length - 1,
      Math.max(0, Math.floor(v * EXPERIENCE_TIMELINE.length))
    );
    setActiveIdx(idx);
  });

  const activeItem = EXPERIENCE_TIMELINE[activeIdx];

  return (
    <section className="experience-section" id="experience">
      <div className="container exp-layout">
        <div className="exp-sticky">
          <div className="eyebrow">
            <span>CAREER TIMELINE · SCROLL SPINE</span>
          </div>
          <h2 className="section-title">
            5+ years across{" "}
            <em className="serif-accent">five growth teams.</em>
          </h2>
          <p className="exp-lead">
            From foundational technical SEO analysis in 2019 to leading
            full-funnel SEO, ASO, Google App Campaigns, and Meta Ads today.
          </p>

          <div className="exp-counter-box">
            <span className="exp-counter-box__label">
              ACTIVE TIMELINE STAGE · 0{activeIdx + 1}/0{EXPERIENCE_TIMELINE.length}
            </span>
            <strong className="exp-counter-box__value">
              {activeItem.period} · {activeItem.company}
            </strong>
          </div>
        </div>

        <div className="exp-timeline" ref={timelineRef}>
          <div className="exp-spine" aria-hidden="true">
            <motion.div
              className="exp-spine__fill"
              style={{ scaleY: smoothSpine }}
            />
          </div>

          {EXPERIENCE_TIMELINE.map((item, idx) => {
            const isActive = idx <= activeIdx;
            return (
              <motion.article
                key={item.id}
                className={`exp-item ${idx === activeIdx ? "is-active" : ""}`}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.48, delay: 0.05 }}
                style={{
                  borderColor: isActive ? "var(--accent)" : undefined,
                }}
              >
                <span
                  className="exp-dot"
                  aria-hidden="true"
                  style={
                    isActive
                      ? {
                          borderColor: "var(--accent)",
                          backgroundColor: "var(--accent)",
                        }
                      : undefined
                  }
                />
                <div className="exp-meta">
                  <span className="exp-date">{item.period}</span>
                  <span className="exp-company">{item.company}</span>
                </div>
                <h3>{item.role}</h3>
                <ul>
                  {item.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
