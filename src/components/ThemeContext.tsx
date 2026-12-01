"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export type ThemeMode = "light" | "dark";
export type ExperienceId =
  | "studio"
  | "newspaper"
  | "analytics"
  | "blueprint"
  | "terminal";

export interface ExperienceOption {
  id: ExperienceId;
  name: string;
  tagline: string;
  previewText: string;
  recommendedMode?: ThemeMode;
  recommendedAccent?: string;
}

export interface ColorPreset {
  id: string;
  name: string;
  hex: string;
}

export const EXPERIENCE_OPTIONS: ExperienceOption[] = [
  {
    id: "studio",
    name: "Studio",
    tagline: "Warm editorial paper & rounded cards",
    previewText: "Aa Studio",
    recommendedAccent: "#FF5A1F",
  },
  {
    id: "newspaper",
    name: "Newsprint",
    tagline: "Broadsheet serif & sharp ink rules",
    previewText: "The Daily Brief",
    recommendedAccent: "#B91C1C",
  },
  {
    id: "analytics",
    name: "Console",
    tagline: "Search Console grid & top accent bars",
    previewText: "GSC · +150%",
    recommendedAccent: "#1A73E8",
  },
  {
    id: "blueprint",
    name: "Blueprint",
    tagline: "Drafting graph paper & offset shadows",
    previewText: "Grid · 24px",
    recommendedAccent: "#2F4BFF",
  },
  {
    id: "terminal",
    name: "Code / LLM",
    tagline: "Developer matrix & mono tags",
    previewText: "<schema />",
    recommendedMode: "dark",
    recommendedAccent: "#0F9D58",
  },
];

export const COLOR_PRESETS: ColorPreset[] = [
  { id: "ember", name: "Signal Orange", hex: "#FF5A1F" },
  { id: "cobalt", name: "Cobalt", hex: "#2F4BFF" },
  { id: "emerald", name: "Emerald", hex: "#0F9D58" },
  { id: "crimson", name: "Crimson", hex: "#DC2626" },
  { id: "violet", name: "Violet", hex: "#7C3AED" },
  { id: "lagoon", name: "Lagoon", hex: "#0284C7" },
];

export interface ThemeConfig {
  mode: ThemeMode;
  experience: ExperienceId;
  accent: string;
  customBg: string | null;
  customCard: string | null;
  customInk: string | null;
}

const DEFAULT_CONFIG: ThemeConfig = {
  mode: "light",
  experience: "studio",
  accent: "#FF5A1F",
  customBg: null,
  customCard: null,
  customInk: null,
};

const STORAGE_KEY = "ram-theme-config-v2";

function normalizeHex(hex: string, fallback = DEFAULT_CONFIG.accent): string {
  const clean = hex.trim().replace(/^#/, "");
  if (/^[0-9a-fA-F]{6}$/.test(clean)) return `#${clean.toUpperCase()}`;
  if (/^[0-9a-fA-F]{3}$/.test(clean)) {
    return `#${clean
      .split("")
      .map((c) => c + c)
      .join("")
      .toUpperCase()}`;
  }
  return fallback;
}

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const n = normalizeHex(hex).slice(1);
  return {
    r: parseInt(n.slice(0, 2), 16),
    g: parseInt(n.slice(2, 4), 16),
    b: parseInt(n.slice(4, 6), 16),
  };
}

function mixHex(hex1: string, hex2: string, weight: number): string {
  const c1 = hexToRgb(hex1);
  const c2 = hexToRgb(hex2);
  const w = Math.min(1, Math.max(0, weight));
  const r = Math.round(c1.r * (1 - w) + c2.r * w);
  const g = Math.round(c1.g * (1 - w) + c2.g * w);
  const b = Math.round(c1.b * (1 - w) + c2.b * w);
  return `#${[r, g, b]
    .map((v) => v.toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase()}`;
}

function getRelativeLuminance(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  const toLinear = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

export function generateAccentScale(hex: string): string[] {
  const base = normalizeHex(hex);
  return [
    mixHex(base, "#FFFFFF", 0.9),
    mixHex(base, "#FFFFFF", 0.76),
    mixHex(base, "#FFFFFF", 0.58),
    mixHex(base, "#FFFFFF", 0.36),
    mixHex(base, "#FFFFFF", 0.16),
    base,
    mixHex(base, "#000000", 0.16),
    mixHex(base, "#000000", 0.34),
    mixHex(base, "#000000", 0.54),
  ];
}

export function applyThemeToDom(cfg: ThemeConfig) {
  const root = document.documentElement;
  const accent = normalizeHex(cfg.accent);
  const lum = getRelativeLuminance(accent);
  const contrastInk = lum > 0.44 ? "#15130F" : "#FFFFFF";
  const accentHover = mixHex(accent, "#000000", 0.14);
  const accentInkLight = lum > 0.35 ? mixHex(accent, "#000000", 0.28) : accent;
  const accentLight = mixHex(accent, "#FFFFFF", 0.35);
  const accentSoftLight = mixHex(accent, "#FFFFFF", 0.86);
  const { r, g, b } = hexToRgb(accent);

  root.setAttribute("data-theme", cfg.mode);
  root.setAttribute("data-experience", cfg.experience);

  // Accent tokens
  root.style.setProperty("--accent", accent);
  root.style.setProperty("--accent-hover", accentHover);
  root.style.setProperty("--accent-light", accentLight);
  root.style.setProperty("--accent-contrast", contrastInk);
  root.style.setProperty(
    "--accent-ink",
    cfg.mode === "dark" ? accentLight : accentInkLight
  );
  root.style.setProperty(
    "--accent-soft",
    cfg.mode === "dark" ? `rgba(${r}, ${g}, ${b}, 0.18)` : accentSoftLight
  );
  root.style.setProperty("--accent-rgb", `${r}, ${g}, ${b}`);

  // Optional custom page background override
  if (cfg.customBg) {
    const bg = normalizeHex(cfg.customBg);
    const bgIsDark = getRelativeLuminance(bg) < 0.35;
    const bgRgb = hexToRgb(bg);
    const paper2 = bgIsDark
      ? mixHex(bg, "#FFFFFF", 0.06)
      : mixHex(bg, "#000000", 0.05);
    const lineCol = bgIsDark
      ? mixHex(bg, "#FFFFFF", 0.16)
      : mixHex(bg, "#000000", 0.14);

    root.style.setProperty("--paper", bg);
    root.style.setProperty("--paper-2", paper2);
    root.style.setProperty("--line", lineCol);
    root.style.setProperty(
      "--header-bg",
      `rgba(${bgRgb.r}, ${bgRgb.g}, ${bgRgb.b}, 0.94)`
    );

    if (!cfg.customInk) {
      const autoInk = bgIsDark ? "#F5F1EA" : "#15130F";
      const autoInk2 = bgIsDark ? "#EAE4D9" : "#221E18";
      const autoMuted = bgIsDark ? "#B0A99D" : "#5E584F";
      root.style.setProperty("--ink", autoInk);
      root.style.setProperty("--ink-2", autoInk2);
      root.style.setProperty("--muted", autoMuted);
    }
  } else {
    root.style.removeProperty("--paper");
    root.style.removeProperty("--paper-2");
    root.style.removeProperty("--line");
    root.style.removeProperty("--header-bg");
  }

  // Optional custom card surface override
  if (cfg.customCard) {
    root.style.setProperty("--card", normalizeHex(cfg.customCard));
  } else {
    root.style.removeProperty("--card");
  }

  // Optional custom text/ink override
  if (cfg.customInk) {
    const ink = normalizeHex(cfg.customInk);
    const inkLum = getRelativeLuminance(ink);
    root.style.setProperty("--ink", ink);
    root.style.setProperty(
      "--ink-2",
      inkLum > 0.5 ? mixHex(ink, "#000000", 0.12) : mixHex(ink, "#FFFFFF", 0.12)
    );
    root.style.setProperty(
      "--muted",
      inkLum > 0.5 ? mixHex(ink, "#000000", 0.32) : mixHex(ink, "#FFFFFF", 0.36)
    );
  } else if (!cfg.customBg) {
    root.style.removeProperty("--ink");
    root.style.removeProperty("--ink-2");
    root.style.removeProperty("--muted");
  }
}

interface ThemeContextValue {
  config: ThemeConfig;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  setMode: (mode: ThemeMode) => void;
  toggleMode: () => void;
  setExperience: (exp: ExperienceId) => void;
  setAccent: (hex: string) => void;
  setCustomBg: (hex: string | null) => void;
  setCustomCard: (hex: string | null) => void;
  setCustomInk: (hex: string | null) => void;
  surpriseMe: () => void;
  resetTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfig] = useState<ThemeConfig>(DEFAULT_CONFIG);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<ThemeConfig>;
        const next: ThemeConfig = {
          mode: parsed.mode === "dark" ? "dark" : "light",
          experience:
            EXPERIENCE_OPTIONS.some((e) => e.id === parsed.experience) &&
            parsed.experience
              ? parsed.experience
              : "studio",
          accent: parsed.accent
            ? normalizeHex(parsed.accent)
            : DEFAULT_CONFIG.accent,
          customBg: parsed.customBg ? normalizeHex(parsed.customBg) : null,
          customCard: parsed.customCard ? normalizeHex(parsed.customCard) : null,
          customInk: parsed.customInk ? normalizeHex(parsed.customInk) : null,
        };
        setConfig(next);
        applyThemeToDom(next);
        return;
      }
    } catch {
      /* ignore storage errors */
    }
    const attrMode = document.documentElement.getAttribute("data-theme");
    const init: ThemeConfig = {
      ...DEFAULT_CONFIG,
      mode: attrMode === "dark" ? "dark" : "light",
    };
    setConfig(init);
    applyThemeToDom(init);
  }, []);

  const updateConfig = useCallback(
    (updater: (prev: ThemeConfig) => ThemeConfig) => {
      setConfig((prev) => {
        const next = updater(prev);
        applyThemeToDom(next);
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
          /* ignore storage errors */
        }
        return next;
      });
    },
    []
  );

  const setMode = useCallback(
    (mode: ThemeMode) =>
      updateConfig((prev) => ({
        ...prev,
        mode,
        customBg: null,
        customCard: null,
        customInk: null,
      })),
    [updateConfig]
  );

  const toggleMode = useCallback(
    () =>
      updateConfig((prev) => ({
        ...prev,
        mode: prev.mode === "dark" ? "light" : "dark",
        customBg: null,
        customCard: null,
        customInk: null,
      })),
    [updateConfig]
  );

  const setExperience = useCallback(
    (experience: ExperienceId) =>
      updateConfig((prev) => {
        const opt = EXPERIENCE_OPTIONS.find((e) => e.id === experience);
        return {
          ...prev,
          experience,
          mode: opt?.recommendedMode ?? prev.mode,
          accent: opt?.recommendedAccent ?? prev.accent,
          customBg: null,
          customCard: null,
          customInk: null,
        };
      }),
    [updateConfig]
  );

  const setAccent = useCallback(
    (hex: string) =>
      updateConfig((prev) => ({ ...prev, accent: normalizeHex(hex) })),
    [updateConfig]
  );

  const setCustomBg = useCallback(
    (hex: string | null) =>
      updateConfig((prev) => ({
        ...prev,
        customBg: hex ? normalizeHex(hex) : null,
      })),
    [updateConfig]
  );

  const setCustomCard = useCallback(
    (hex: string | null) =>
      updateConfig((prev) => ({
        ...prev,
        customCard: hex ? normalizeHex(hex) : null,
      })),
    [updateConfig]
  );

  const setCustomInk = useCallback(
    (hex: string | null) =>
      updateConfig((prev) => ({
        ...prev,
        customInk: hex ? normalizeHex(hex) : null,
      })),
    [updateConfig]
  );

  const surpriseMe = useCallback(() => {
    const exp =
      EXPERIENCE_OPTIONS[Math.floor(Math.random() * EXPERIENCE_OPTIONS.length)]
        .id;
    const preset =
      COLOR_PRESETS[Math.floor(Math.random() * COLOR_PRESETS.length)].hex;
    const mode: ThemeMode =
      exp === "terminal" ? "dark" : Math.random() > 0.45 ? "light" : "dark";
    updateConfig(() => ({
      mode,
      experience: exp,
      accent: preset,
      customBg: null,
      customCard: null,
      customInk: null,
    }));
  }, [updateConfig]);

  const resetTheme = useCallback(() => {
    updateConfig(() => DEFAULT_CONFIG);
  }, [updateConfig]);

  return (
    <ThemeContext.Provider
      value={{
        config,
        drawerOpen,
        setDrawerOpen,
        setMode,
        toggleMode,
        setExperience,
        setAccent,
        setCustomBg,
        setCustomCard,
        setCustomInk,
        surpriseMe,
        resetTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function usePortfolioTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("usePortfolioTheme must be used inside ThemeProvider");
  }
  return ctx;
}
