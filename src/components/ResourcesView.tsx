"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { RESOURCES_DATA } from "@/data/ramPortfolio";

export default function ResourcesView() {
  const [monthlyBudget, setMonthlyBudget] = useState(100000);
  const [baselineCpi, setBaselineCpi] = useState(40);
  const [cpiReductionPct, setCpiReductionPct] = useState(45);
  const [roasLiftPct, setRoasLiftPct] = useState(35);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const optimizedCpi = Math.max(1, baselineCpi * (1 - cpiReductionPct / 100));
  const baselineInstalls = Math.round(monthlyBudget / baselineCpi);
  const optimizedInstalls = Math.round(monthlyBudget / optimizedCpi);
  const extraInstalls = optimizedInstalls - baselineInstalls;

  const copyChecklist = async (id: string, title: string, items: string[]) => {
    const text = `${title}\n\n${items.map((x, i) => `${i + 1}. ${x}`).join("\n")}`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      /* ignore clipboard fallback */
    }
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section className="seo-section">
      <div className="container">
        {/* Interactive CPI & ROAS Estimator */}
        <motion.div
          className="calc-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <div className="eyebrow eyebrow--light">
              <span>FREE CALCULATOR · APP CAMPAIGNS</span>
            </div>
            <h2
              className="section-title"
              style={{ color: "var(--on-night)", fontSize: "clamp(28px, 3vw, 40px)", marginBottom: 14 }}
            >
              CPI Reduction &amp; Install{" "}
              <em className="serif-accent">Scale Estimator.</em>
            </h2>
            <p
              style={{
                color: "rgba(245, 241, 234, 0.75)",
                margin: "0 0 22px",
                fontSize: 14.5,
              }}
            >
              Modeled on the 40%–50% CPI drop and +30%–35% ROAS lift achieved
              across Prelax Infotech and Earmarrk. Adjust sliders to estimate
              impact on your monthly budget.
            </p>

            <div className="calc-inputs">
              <div className="calc-field">
                <label htmlFor="budgetRange">
                  <span>Monthly Ad Budget</span>
                  <span>₹{monthlyBudget.toLocaleString("en-IN")}</span>
                </label>
                <input
                  id="budgetRange"
                  type="range"
                  min={20000}
                  max={500000}
                  step={10000}
                  value={monthlyBudget}
                  onChange={(e) => setMonthlyBudget(Number(e.target.value))}
                />
              </div>

              <div className="calc-field">
                <label htmlFor="cpiRange">
                  <span>Current Baseline CPI</span>
                  <span>₹{baselineCpi}</span>
                </label>
                <input
                  id="cpiRange"
                  type="range"
                  min={10}
                  max={150}
                  step={2}
                  value={baselineCpi}
                  onChange={(e) => setBaselineCpi(Number(e.target.value))}
                />
              </div>

              <div className="calc-field">
                <label htmlFor="dropRange">
                  <span>ASO + Creative CPI Reduction</span>
                  <span>-{cpiReductionPct}%</span>
                </label>
                <input
                  id="dropRange"
                  type="range"
                  min={15}
                  max={55}
                  step={5}
                  value={cpiReductionPct}
                  onChange={(e) => setCpiReductionPct(Number(e.target.value))}
                />
              </div>

              <div className="calc-field">
                <label htmlFor="roasRange">
                  <span>Target ROAS Improvement</span>
                  <span>+{roasLiftPct}%</span>
                </label>
                <input
                  id="roasRange"
                  type="range"
                  min={10}
                  max={50}
                  step={5}
                  value={roasLiftPct}
                  onChange={(e) => setRoasLiftPct(Number(e.target.value))}
                />
              </div>
            </div>
          </div>

          <div className="calc-results">
            <div className="calc-stat">
              <strong>₹{optimizedCpi.toFixed(1)}</strong>
              <span>New Optimized CPI (from ₹{baselineCpi})</span>
            </div>
            <div className="calc-stat">
              <strong>{optimizedInstalls.toLocaleString("en-IN")}</strong>
              <span>Projected Monthly Installs</span>
            </div>
            <div className="calc-stat">
              <strong style={{ color: "var(--accent-light)" }}>
                +{extraInstalls.toLocaleString("en-IN")}
              </strong>
              <span>Extra Installs on Same Budget</span>
            </div>
            <div className="calc-stat">
              <strong style={{ color: "var(--accent-light)" }}>
                +{roasLiftPct}%
              </strong>
              <span>Projected ROAS Efficiency Lift</span>
            </div>
          </div>
        </motion.div>

        {/* Checklists & Playbooks */}
        <div className="resource-grid">
          {RESOURCES_DATA.map((res) => (
            <article key={res.id} className="resource-card">
              <div>
                <span className="cs-pill">{res.type}</span>
                <h3>{res.title}</h3>
                <p>{res.desc}</p>
                <ul className="resource-checklist">
                  {res.checklist.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <button
                  type="button"
                  className="outline-btn"
                  onClick={() => copyChecklist(res.id, res.title, res.checklist)}
                >
                  {copiedId === res.id
                    ? "Copied checklist ✓"
                    : "Copy checklist →"}
                </button>
              </div>
            </article>
          ))}
        </div>

        <p
          style={{
            marginTop: 36,
            textAlign: "center",
            color: "var(--muted)",
            fontSize: 15.5,
          }}
        >
          Looking for full campaign breakdowns instead?{" "}
          <Link
            href="/blog"
            style={{
              color: "var(--accent-ink)",
              fontWeight: 600,
              textDecoration: "underline",
            }}
          >
            Read the blog →
          </Link>
        </p>
      </div>
    </section>
  );
}
