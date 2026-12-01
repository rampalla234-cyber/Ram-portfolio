"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Download, Mail, MapPin, Phone, Printer } from "lucide-react";
import PageBreadcrumbs from "@/components/PageBreadcrumbs";
import { RESUME_CONTENT } from "@/data/resumeData";

const RESUME_SECTIONS = [
  { id: "cv-summary", num: "01", label: "SUMMARY" },
  { id: "cv-experience", num: "02", label: "EXPERIENCE" },
  { id: "cv-education", num: "03", label: "EDUCATION" },
  { id: "cv-skills", num: "04", label: "SKILLS" },
  { id: "cv-languages", num: "05", label: "LANGUAGES" },
];

export default function ResumeView() {
  const { scrollYProgress } = useScroll();
  const [activeIdx, setActiveIdx] = useState(0);
  const [scrollPct, setScrollPct] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setScrollPct(Math.round(Math.min(1, Math.max(0, v)) * 100));
  });

  useEffect(() => {
    const els = RESUME_SECTIONS.map((s) =>
      document.getElementById(s.id)
    ).filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = RESUME_SECTIONS.findIndex(
              (s) => s.id === entry.target.id
            );
            if (idx !== -1) setActiveIdx(idx);
          }
        });
      },
      { rootMargin: "-30% 0px -55% 0px" }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const jumpToSection = (id: string, idx: number) => {
    setActiveIdx(idx);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const activeSection = RESUME_SECTIONS[activeIdx];

  return (
    <>
      {/* Top Hero Header */}
      <section className="resume-page-head print-hide">
        <div className="container">
          <PageBreadcrumbs items={[{ label: "Resume" }]} />
          <div className="resume-head-row">
            <div>
              <div className="eyebrow">
                <span>CURRICULUM VITAE</span>
              </div>
              <h1 className="resume-page-title">Resume / Experience</h1>
            </div>

            <div className="resume-head-actions">
              <button
                type="button"
                className="outline-btn"
                onClick={() => window.print()}
              >
                <Printer size={15} />
                Print / Save as PDF
              </button>
              <a
                href="/Ram-Palla-Resume.pdf"
                download="Ram-Palla-Resume.pdf"
                className="outline-btn"
              >
                <Download size={15} />
                Download PDF
              </a>
              <Link href="/contact" className="btn btn--accent">
                Contact Ram →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Printable Resume Sheet */}
      <section className="resume-sheet-wrap">
        <div className="container">
          <motion.article
            className="resume-sheet"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Sheet Top Identity Header */}
            <header className="cv-header">
              <div>
                <h2 className="cv-name">{RESUME_CONTENT.name}</h2>
                <p className="cv-role">{RESUME_CONTENT.title}</p>
              </div>

              <div className="cv-contact">
                <a href={`mailto:${RESUME_CONTENT.contact.email}`}>
                  <Mail size={13} />
                  <span>{RESUME_CONTENT.contact.email}</span>
                </a>
                <a href={`tel:+91${RESUME_CONTENT.contact.phone}`}>
                  <Phone size={13} />
                  <span>{RESUME_CONTENT.contact.phoneDisplay}</span>
                </a>
                <span className="cv-address">
                  <MapPin size={13} />
                  <span>{RESUME_CONTENT.contact.address}</span>
                </span>
              </div>
            </header>

            {/* 01. PROFESSIONAL SUMMARY */}
            <section id="cv-summary" className="cv-section">
              <h3 className="cv-section-label">
                <span>01</span> PROFESSIONAL SUMMARY
              </h3>
              <p className="cv-summary-text">{RESUME_CONTENT.profile}</p>
            </section>

            {/* 02. WORK EXPERIENCE */}
            <section id="cv-experience" className="cv-section">
              <h3 className="cv-section-label">
                <span>02</span> WORK EXPERIENCE
              </h3>

              <div className="cv-roles">
                {RESUME_CONTENT.experience.map((job) => (
                  <article
                    key={`${job.company}-${job.period}`}
                    className="cv-role-block"
                  >
                    <div className="cv-role-head">
                      <div>
                        <h4>{job.title}</h4>
                        <div className="cv-company">{job.company}</div>
                      </div>
                      <span className="cv-period">{job.period}</span>
                    </div>

                    <ul className="cv-bullets">
                      {job.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>

            {/* 03. EDUCATION */}
            <section id="cv-education" className="cv-section">
              <h3 className="cv-section-label">
                <span>03</span> EDUCATION
              </h3>
              <div className="cv-edu-grid">
                {RESUME_CONTENT.education.map((edu) => (
                  <div key={edu.degree} className="cv-edu-card">
                    <span className="cv-period">{edu.period}</span>
                    <h4>{edu.degree}</h4>
                    <p>{edu.institution}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 04. SKILLS */}
            <section id="cv-skills" className="cv-section">
              <h3 className="cv-section-label">
                <span>04</span> SKILLS
              </h3>
              <div className="cv-pill-grid">
                {RESUME_CONTENT.skills.map((skill) => (
                  <span key={skill} className="cv-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </section>

            {/* 05. LANGUAGES */}
            <section id="cv-languages" className="cv-section cv-section--last">
              <h3 className="cv-section-label">
                <span>05</span> LANGUAGES
              </h3>
              <div className="cv-pill-grid">
                {RESUME_CONTENT.languages.map((lang) => (
                  <span key={lang} className="cv-pill cv-pill--muted">
                    {lang}
                  </span>
                ))}
              </div>
            </section>
          </motion.article>
        </div>
      </section>

      {/* Floating Bottom Scroll HUD (like reference screenshot) */}
      <div className="resume-hud print-hide" aria-label="Resume section navigator">
        <div className="resume-hud__meta">
          <span>
            RESUME · {activeSection.num} / 0{RESUME_SECTIONS.length}
          </span>
          <strong>{activeSection.label}</strong>
        </div>

        <div className="resume-hud__steps">
          {RESUME_SECTIONS.map((sec, idx) => (
            <button
              key={sec.id}
              type="button"
              className={`resume-hud__btn ${idx === activeIdx ? "is-active" : ""}`}
              onClick={() => jumpToSection(sec.id, idx)}
              title={`Jump to ${sec.label}`}
            >
              {sec.num}
            </button>
          ))}
        </div>

        <span className="resume-hud__pct">
          {String(scrollPct).padStart(2, "0")}%
        </span>
      </div>
    </>
  );
}
