"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, RotateCcw, X, Sun, Moon } from "lucide-react";
import {
  COLOR_PRESETS,
  EXPERIENCE_OPTIONS,
  generateAccentScale,
  usePortfolioTheme,
} from "@/components/ThemeContext";

export default function ThemeBuilderDrawer() {
  const {
    config,
    drawerOpen,
    setDrawerOpen,
    setMode,
    setExperience,
    setAccent,
    setCustomBg,
    setCustomCard,
    setCustomInk,
    surpriseMe,
    resetTheme,
  } = usePortfolioTheme();

  const [hexDraft, setHexDraft] = useState(config.accent);
  const [bgDraft, setBgDraft] = useState(
    config.customBg || (config.mode === "dark" ? "#15130F" : "#F5F1EA")
  );
  const [cardDraft, setCardDraft] = useState(
    config.customCard || (config.mode === "dark" ? "#1F1C17" : "#FBF9F5")
  );
  const [inkDraft, setInkDraft] = useState(
    config.customInk || (config.mode === "dark" ? "#F5F1EA" : "#15130F")
  );

  useEffect(() => {
    setHexDraft(config.accent);
  }, [config.accent]);

  useEffect(() => {
    setBgDraft(
      config.customBg || (config.mode === "dark" ? "#15130F" : "#F5F1EA")
    );
    setCardDraft(
      config.customCard || (config.mode === "dark" ? "#1F1C17" : "#FBF9F5")
    );
    setInkDraft(
      config.customInk || (config.mode === "dark" ? "#F5F1EA" : "#15130F")
    );
  }, [config.customBg, config.customCard, config.customInk, config.mode]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setDrawerOpen]);

  const scaleSwatches = generateAccentScale(config.accent);

  return (
    <AnimatePresence>
      {drawerOpen && (
        <>
          <motion.div
            className="tb-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDrawerOpen(false)}
          />

          <motion.aside
            className="tb-drawer"
            data-lenis-prevent="true"
            onWheel={(e) => e.stopPropagation()}
            onTouchMove={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Live Theme Builder"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Top Bar */}
            <div className="tb-top">
              <span className="tb-live-pill">
                <span className="tb-dot" aria-hidden="true" />
                THEME · LIVE
              </span>
              <button
                type="button"
                className="tb-close"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close theme builder"
              >
                <X size={17} />
              </button>
            </div>

            <div className="tb-body" data-lenis-prevent="true">
              <div className="tb-header-row">
                <div>
                  <span className="tb-eyebrow">THEME BUILDER</span>
                  <h2>Site variables</h2>
                  <p>
                    Switch themes, color presets, or pick your own custom
                    background, card, text &amp; accent colors live.
                  </p>
                </div>

                <div className="tb-quick-actions">
                  <button
                    type="button"
                    className="tb-surprise-btn"
                    onClick={surpriseMe}
                  >
                    <Sparkles size={13} />
                    Surprise me
                  </button>
                  <button
                    type="button"
                    className="tb-reset-btn"
                    onClick={resetTheme}
                  >
                    <RotateCcw size={12} />
                    Reset
                  </button>
                </div>
              </div>

              {/* Light / Dark Mode Switch at Top for Quick Access */}
              <div className="tb-section">
                <span className="tb-label">MODE (LIGHT / DARK)</span>
                <div
                  className="tb-mode-toggle"
                  role="group"
                  aria-label="Color mode"
                >
                  <button
                    type="button"
                    className={config.mode === "light" ? "is-active" : ""}
                    onClick={() => setMode("light")}
                  >
                    <Sun size={14} />
                    Light
                  </button>
                  <button
                    type="button"
                    className={config.mode === "dark" ? "is-active" : ""}
                    onClick={() => setMode("dark")}
                  >
                    <Moon size={14} />
                    Dark
                  </button>
                </div>
              </div>

              {/* 5 Real Experience Themes */}
              <div className="tb-section">
                <span className="tb-label">EXPERIENCE (5 REAL THEMES)</span>
                <div className="tb-exp-grid">
                  {EXPERIENCE_OPTIONS.map((exp) => {
                    const active = config.experience === exp.id;
                    return (
                      <button
                        key={exp.id}
                        type="button"
                        className={`tb-exp-card ${active ? "is-active" : ""}`}
                        onClick={() => setExperience(exp.id)}
                      >
                        <div className={`tb-exp-preview tb-exp-preview--${exp.id}`}>
                          <span>{exp.previewText}</span>
                        </div>
                        <strong>{exp.name}</strong>
                        <small>{exp.tagline}</small>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Color Presets */}
              <div className="tb-section">
                <span className="tb-label">COLOUR PRESETS</span>
                <div className="tb-presets-grid">
                  {COLOR_PRESETS.map((preset) => {
                    const active =
                      config.accent.toUpperCase() === preset.hex.toUpperCase();
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        className={`tb-preset-pill ${active ? "is-active" : ""}`}
                        onClick={() => setAccent(preset.hex)}
                      >
                        <span
                          className="tb-preset-swatch"
                          style={{ backgroundColor: preset.hex }}
                          aria-hidden="true"
                        />
                        <span>{preset.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Accent Color Picker + Scale */}
              <div className="tb-section">
                <span className="tb-label">ACCENT · PRIMARY COLOR</span>
                <div className="tb-hex-row">
                  <label className="tb-color-input" title="Pick accent color">
                    <input
                      type="color"
                      value={config.accent}
                      onChange={(e) => setAccent(e.target.value)}
                      aria-label="Choose custom accent color"
                    />
                    <span
                      className="tb-color-preview"
                      style={{ backgroundColor: config.accent }}
                    />
                  </label>
                  <input
                    type="text"
                    className="tb-hex-field"
                    value={hexDraft}
                    onChange={(e) => {
                      const val = e.target.value;
                      setHexDraft(val);
                      if (/^#?[0-9a-fA-F]{6}$/.test(val.trim())) {
                        setAccent(val);
                      }
                    }}
                    aria-label="Accent hex value"
                  />
                </div>

                <div className="tb-scale-strip" aria-label="Accent shade scale">
                  {scaleSwatches.map((shade, idx) => (
                    <button
                      key={idx}
                      type="button"
                      className="tb-scale-cell"
                      style={{ backgroundColor: shade }}
                      title={`Use shade ${shade}`}
                      onClick={() => setAccent(shade)}
                      aria-label={`Apply shade ${shade}`}
                    />
                  ))}
                </div>
              </div>

              {/* Full Custom Site Color Pickers (Background, Card, Text) */}
              <div className="tb-section">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span className="tb-label">CUSTOM SITE COLORS</span>
                  {(config.customBg || config.customCard || config.customInk) && (
                    <button
                      type="button"
                      className="tb-reset-btn"
                      onClick={() => {
                        setCustomBg(null);
                        setCustomCard(null);
                        setCustomInk(null);
                      }}
                    >
                      Clear custom
                    </button>
                  )}
                </div>

                <div className="tb-custom-pickers">
                  <div className="tb-picker-item">
                    <span>Page Background</span>
                    <div className="tb-hex-row">
                      <label className="tb-color-input" title="Pick page background">
                        <input
                          type="color"
                          value={bgDraft}
                          onChange={(e) => setCustomBg(e.target.value)}
                          aria-label="Choose page background color"
                        />
                        <span
                          className="tb-color-preview"
                          style={{ backgroundColor: bgDraft }}
                        />
                      </label>
                      <input
                        type="text"
                        className="tb-hex-field"
                        value={bgDraft}
                        onChange={(e) => {
                          setBgDraft(e.target.value);
                          if (/^#?[0-9a-fA-F]{6}$/.test(e.target.value.trim())) {
                            setCustomBg(e.target.value);
                          }
                        }}
                        aria-label="Background hex value"
                      />
                    </div>
                  </div>

                  <div className="tb-picker-item">
                    <span>Card Surface</span>
                    <div className="tb-hex-row">
                      <label className="tb-color-input" title="Pick card surface color">
                        <input
                          type="color"
                          value={cardDraft}
                          onChange={(e) => setCustomCard(e.target.value)}
                          aria-label="Choose card surface color"
                        />
                        <span
                          className="tb-color-preview"
                          style={{ backgroundColor: cardDraft }}
                        />
                      </label>
                      <input
                        type="text"
                        className="tb-hex-field"
                        value={cardDraft}
                        onChange={(e) => {
                          setCardDraft(e.target.value);
                          if (/^#?[0-9a-fA-F]{6}$/.test(e.target.value.trim())) {
                            setCustomCard(e.target.value);
                          }
                        }}
                        aria-label="Card hex value"
                      />
                    </div>
                  </div>

                  <div className="tb-picker-item">
                    <span>Text / Ink Color</span>
                    <div className="tb-hex-row">
                      <label className="tb-color-input" title="Pick text color">
                        <input
                          type="color"
                          value={inkDraft}
                          onChange={(e) => setCustomInk(e.target.value)}
                          aria-label="Choose text color"
                        />
                        <span
                          className="tb-color-preview"
                          style={{ backgroundColor: inkDraft }}
                        />
                      </label>
                      <input
                        type="text"
                        className="tb-hex-field"
                        value={inkDraft}
                        onChange={(e) => {
                          setInkDraft(e.target.value);
                          if (/^#?[0-9a-fA-F]{6}$/.test(e.target.value.trim())) {
                            setCustomInk(e.target.value);
                          }
                        }}
                        aria-label="Text hex value"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
