"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { RAM_PROFILE } from "@/data/ramPortfolio";

export default function CtaBanner({
  eyebrow = "AVAILABLE FOR DIGITAL MARKETING ROLES & GROWTH PROJECTS",
  heading = "Want rankings, installs & ROI like this for",
  accent = "your team?",
  subcopy,
  primaryHref = "/contact",
  primaryLabel = "Go to contact page →",
}: {
  eyebrow?: string;
  heading?: string;
  accent?: string;
  subcopy?: string;
  primaryHref?: string;
  primaryLabel?: string;
}) {
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const copyText = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setToastMsg(`${label} copied: ${text}`);
    } catch {
      setToastMsg(text);
    }
    setTimeout(() => setToastMsg(null), 2400);
  };

  return (
    <section className="cta-section" id="contact-cta">
      <div className="container">
        <motion.div
          className="cta-banner"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.52 }}
        >
          <span className="cta-eyebrow">{eyebrow}</span>
          <h2>
            {heading}{" "}
            <em className="serif-accent serif-accent--dark">{accent}</em>
          </h2>
          <p className="cta-sub">
            {subcopy ||
              `Reach out directly via phone, WhatsApp, or email — based in ${RAM_PROFILE.shortLocation} and fluent in ${RAM_PROFILE.languages.join(", ")}.`}
          </p>

          <div className="cta-actions">
            <Link href={primaryHref} className="btn btn--dark">
              {primaryLabel}
            </Link>
            <a
              href={RAM_PROFILE.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--whatsapp"
            >
              WhatsApp {RAM_PROFILE.phone}
            </a>
            <button
              type="button"
              className="btn btn--ghost-light"
              onClick={() => copyText(RAM_PROFILE.email, "Email")}
            >
              Copy {RAM_PROFILE.email}
            </button>
          </div>

          <div className="cta-contact-strip">
            <span>
              <strong>Phone:</strong>{" "}
              <a href={RAM_PROFILE.phoneHref}>{RAM_PROFILE.phone}</a>
            </span>
            <span>
              <strong>Email:</strong>{" "}
              <a href={`mailto:${RAM_PROFILE.email}`}>{RAM_PROFILE.email}</a>
            </span>
            <span>
              <strong>Address:</strong> {RAM_PROFILE.address}
            </span>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {toastMsg && (
          <motion.div
            className="toast"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 14, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 14, x: "-50%" }}
          >
            {toastMsg}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
