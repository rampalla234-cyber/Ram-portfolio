"use client";

import { motion } from "framer-motion";
import { RAM_PROFILE } from "@/data/ramPortfolio";

const CORE_PLATFORMS = [
  "Google Search Console",
  "Google Analytics (GA4)",
  "Google Ads & App Campaigns",
  "Google Play Console",
  "Meta Ads Manager (FB + IG)",
  "Technical Crawl & XML Sitemaps",
  "Keyword & Competitor Research",
  "Schema / JSON-LD",
];

export default function SkillsAndCredentials() {
  return (
    <section className="capabilities-section" id="capabilities">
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
              <span>CAPABILITIES &amp; CREDENTIALS</span>
            </div>
            <h2 className="section-title">
              Core skills,{" "}
              <em className="serif-accent">education &amp; languages.</em>
            </h2>
          </div>
          <p className="section-note">
            Technical computer-applications degrees paired with hands-on
            performance marketing execution.
          </p>
        </motion.div>

        <div className="skills-table">
          {RAM_PROFILE.skills.map((skill, idx) => (
            <motion.div
              key={skill.num}
              className="skill-row"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
            >
              <span className="skill-row__num">{skill.num}</span>
              <strong className="skill-row__name">{skill.name}</strong>
              <span className="skill-row__detail">{skill.detail}</span>
            </motion.div>
          ))}
        </div>

        <div className="edu-lang-grid">
          {RAM_PROFILE.education.map((edu, idx) => (
            <motion.div
              key={edu.degree}
              className="cred-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              whileHover={{ y: -3 }}
            >
              <span className="cred-card__tag">
                {edu.period} · {edu.level}
              </span>
              <h3>{edu.degree}</h3>
              <p>{edu.institution}</p>
            </motion.div>
          ))}

          <motion.div
            className="cred-card cred-card--lang"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            whileHover={{ y: -3 }}
          >
            <span className="cred-card__tag">COMMUNICATION</span>
            <h3>Languages Spoken</h3>
            <div className="lang-pills">
              {RAM_PROFILE.languages.map((lang) => (
                <span key={lang}>{lang}</span>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="tools-strip-card">
          <span className="cred-card__tag" style={{ marginBottom: 10 }}>
            PLATFORMS &amp; ANALYTICS STACK
          </span>
          <div className="tools-wrap">
            {CORE_PLATFORMS.map((tool) => (
              <span key={tool} className="tool-pill">
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
