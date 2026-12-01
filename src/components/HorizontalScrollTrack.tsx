"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { HORIZONTAL_REEL } from "@/data/ramPortfolio";

export default function HorizontalScrollTrack() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [maxShift, setMaxShift] = useState(1100);
  const [isMobile, setIsMobile] = useState(false);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const updateMetrics = () => {
      const mobile = window.innerWidth <= 760;
      setIsMobile(mobile);
      if (trackRef.current && !mobile) {
        const overflow = trackRef.current.scrollWidth - window.innerWidth + 48;
        setMaxShift(Math.max(0, overflow));
      }
    };
    updateMetrics();
    window.addEventListener("resize", updateMetrics);
    return () => window.removeEventListener("resize", updateMetrics);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    restDelta: 0.001,
  });

  useMotionValueEvent(smoothProgress, "change", (v) => {
    setPercent(Math.round(Math.min(1, Math.max(0, v)) * 100));
  });

  const x = useTransform(smoothProgress, [0, 1], [0, -maxShift]);

  return (
    <section className="hscroll-section" id="reel" ref={sectionRef}>
      <div className="hscroll-sticky">
        <div className="container hscroll-head">
          <div>
            <div className="eyebrow">
              <span>HORIZONTAL SCROLL-TRACK REEL</span>
            </div>
            <h2 className="hscroll-title">
              Five years of <em className="serif-accent">execution milestones.</em>
            </h2>
          </div>

          <div className="hscroll-scrubber" aria-hidden="true">
            <div className="hscroll-scrubber__meta">
              <span>SCROLL TRACK</span>
              <span>{String(percent).padStart(2, "0")}%</span>
            </div>
            <div className="hscroll-scrubber__bar">
              <motion.div
                className="hscroll-scrubber__fill"
                style={{ scaleX: smoothProgress }}
              />
            </div>
          </div>
        </div>

        <div className="hscroll-viewport">
          <motion.div
            ref={trackRef}
            className="hscroll-track"
            style={isMobile ? undefined : { x }}
          >
            {HORIZONTAL_REEL.map((item, idx) => (
              <motion.article
                key={item.step}
                className="hcard"
                initial={{ opacity: 0.85, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.35 }}
                transition={{ duration: 0.4, delay: idx * 0.03 }}
              >
                <div>
                  <div className="hcard__top">
                    <span className="hcard__num">{item.step}</span>
                    <span className="hcard__tag">{item.tag}</span>
                  </div>
                  <div className="hcard__metric">{item.metric}</div>
                  <h3>{item.title}</h3>
                  <div className="hcard__company">{item.company}</div>
                  <p>{item.summary}</p>
                </div>

                <div className="hcard__chips">
                  {item.highlights.map((chip) => (
                    <span key={chip}>{chip}</span>
                  ))}
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
