"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export interface FaqEntry {
  q: string;
  a: string;
}

export default function FaqAccordion({
  eyebrow = "FAQ",
  title = "Questions about",
  accent = "working together.",
  subtitle = "Quick answers on how I approach organic rankings, app store scale, and paid acquisition ROI.",
  items,
  defaultOpenIndex = 0,
  emitSchema = true,
}: {
  eyebrow?: string;
  title?: string;
  accent?: string;
  subtitle?: string;
  items: FaqEntry[];
  defaultOpenIndex?: number | null;
  emitSchema?: boolean;
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(defaultOpenIndex);

  const faqJsonLd = emitSchema
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: items.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      }
    : null;

  return (
    <section className="faq-section" id="faq">
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
      <div className="container faq-grid">
        <motion.div
          className="faq-left"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <div className="eyebrow">
            <span>{eyebrow}</span>
          </div>
          <h2 className="section-title">
            {title} <em className="serif-accent">{accent}</em>
          </h2>
          {subtitle && <p className="section-note">{subtitle}</p>}
        </motion.div>

        <div className="faq-list">
          {items.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className={`faq-item ${isOpen ? "is-open" : ""}`}
              >
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                >
                  <span>{item.q}</span>
                  <span className="faq-icon" aria-hidden="true">
                    +
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      style={{ overflow: "hidden" }}
                    >
                      <div className="faq-answer">{item.a}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
