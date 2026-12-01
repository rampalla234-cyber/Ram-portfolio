"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CASE_STUDIES, CaseStudyItem } from "@/data/ramPortfolio";

const FILTERS = [
  { id: "all", label: "All work" },
  { id: "seo", label: "SEO" },
  { id: "aeo-geo", label: "AEO / GEO / LLMO" },
  { id: "aso", label: "ASO" },
  { id: "google-ads", label: "Google Ads" },
  { id: "meta-ads", label: "Meta Ads" },
  { id: "social", label: "Social Media" },
] as const;

type FilterId = (typeof FILTERS)[number]["id"];

export default function ChannelCaseStudies() {
  const [activeFilter, setActiveFilter] = useState<FilterId>("all");
  const [selectedCase, setSelectedCase] = useState<CaseStudyItem | null>(null);
  const [dialogTab, setDialogTab] = useState<
    "strategy" | "deliverables" | "telemetry"
  >("strategy");

  const visibleCases =
    activeFilter === "all"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => c.channels.includes(activeFilter));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCase(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
  };

  return (
    <section className="work-section" id="work">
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
              <span>CHANNEL DEEP DIVES</span>
            </div>
            <h2 className="section-title">
              Case studies by <em className="serif-accent">channel.</em>
            </h2>
          </div>

          <div
            className="filter-bar"
            role="group"
            aria-label="Filter case studies by channel"
          >
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                className={`filter-btn ${
                  activeFilter === f.id ? "is-active" : ""
                }`}
                aria-pressed={activeFilter === f.id}
                onClick={() => setActiveFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div className="cs-grid" layout>
          <AnimatePresence mode="popLayout">
            {visibleCases.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.94, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
                className="cs-card"
                tabIndex={0}
                onPointerMove={handlePointerMove}
                onClick={() => {
                  setDialogTab("strategy");
                  setSelectedCase(item);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setDialogTab("strategy");
                    setSelectedCase(item);
                  }
                }}
              >
                <div
                  className={`cs-card__visual ${
                    item.variant === "dark"
                      ? "cs-visual--dark"
                      : item.variant === "warm"
                        ? "cs-visual--warm"
                        : ""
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
                  <span className="cs-cta">View breakdown →</span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Animated Modal Dialog */}
      <AnimatePresence>
        {selectedCase && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedCase(null);
            }}
          >
            <motion.div
              className="cs-dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby="dialogTitle"
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="cs-dialog__top">
                <span className="cs-dialog__badge">{selectedCase.badge}</span>
                <button
                  type="button"
                  className="cs-dialog__close"
                  aria-label="Close breakdown"
                  onClick={() => setSelectedCase(null)}
                >
                  ✕
                </button>
              </div>

              <h2 id="dialogTitle">{selectedCase.title}</h2>
              <p className="cs-dialog__subtitle">{selectedCase.summary}</p>

              <div className="cs-dialog__metrics">
                {selectedCase.outcomes.map((o) => (
                  <div key={o.label} className="cs-dialog__metric-box">
                    <strong>{o.value}</strong>
                    <span>{o.label}</span>
                  </div>
                ))}
              </div>

              <div className="cs-dialog__tabs" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={dialogTab === "strategy"}
                  className={`dialog-tab ${
                    dialogTab === "strategy" ? "is-active" : ""
                  }`}
                  onClick={() => setDialogTab("strategy")}
                >
                  Strategy &amp; Execution
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={dialogTab === "deliverables"}
                  className={`dialog-tab ${
                    dialogTab === "deliverables" ? "is-active" : ""
                  }`}
                  onClick={() => setDialogTab("deliverables")}
                >
                  Deliverables
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={dialogTab === "telemetry"}
                  className={`dialog-tab ${
                    dialogTab === "telemetry" ? "is-active" : ""
                  }`}
                  onClick={() => setDialogTab("telemetry")}
                >
                  Verified Outcomes
                </button>
              </div>

              {dialogTab === "telemetry" ? (
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  {selectedCase.outcomes.map((o, idx) => (
                    <div
                      key={o.label}
                      style={{
                        background: "var(--paper-2)",
                        border: "1px solid var(--line)",
                        borderRadius: 14,
                        padding: "12px 14px",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          fontSize: 13.5,
                          fontWeight: 600,
                          marginBottom: 8,
                        }}
                      >
                        <span>{o.label}</span>
                        <strong style={{ color: "var(--accent-ink)" }}>
                          {o.value}
                        </strong>
                      </div>
                      <div
                        style={{
                          height: 8,
                          borderRadius: 999,
                          background: "var(--line)",
                          overflow: "hidden",
                        }}
                      >
                        <motion.div
                          initial={{ width: "0%" }}
                          animate={{ width: `${92 - idx * 14}%` }}
                          transition={{ duration: 0.55, ease: "easeOut" }}
                          style={{
                            height: "100%",
                            borderRadius: 999,
                            background: "var(--accent)",
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <ul className="cs-dialog__list">
                  {(dialogTab === "strategy"
                    ? selectedCase.strategy
                    : selectedCase.deliverables
                  ).map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
