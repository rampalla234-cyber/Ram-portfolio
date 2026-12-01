"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { Moon, SlidersHorizontal, Sun } from "lucide-react";
import { usePortfolioTheme } from "@/components/ThemeContext";

const NAV_ITEMS = [
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/resources", label: "Resources" },
  { href: "/resume", label: "Resume" },
];

export default function HeaderNav() {
  const pathname = usePathname();
  const { config, toggleMode, setDrawerOpen } = usePortfolioTheme();
  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollPercent, setScrollPercent] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 10);
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setScrollPercent(Math.round(Math.min(1, Math.max(0, latest)) * 100));
  });

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const isActivePath = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <motion.div
          className="scroll-progress__bar"
          style={{ scaleX: smoothProgress }}
        />
      </div>

      <header className={`site-header ${isScrolled ? "is-scrolled" : ""}`}>
        <div className="container header-inner">
          <Link href="/" className="brand" aria-label="Ram Palla home">
            Ram Palla<span className="brand-dot">.</span>
          </Link>

          <nav className="nav-links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={isActivePath(item.href) ? "is-active" : ""}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <span className="scroll-badge" title="Page scroll depth">
              <span className="scroll-badge__dot" aria-hidden="true" />
              {String(scrollPercent).padStart(2, "0")}%
            </span>

            <button
              type="button"
              className="theme-builder-trigger"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open live theme builder"
              title="Customize theme, presets & mode"
            >
              <span
                className="theme-builder-swatch"
                style={{ backgroundColor: config.accent }}
                aria-hidden="true"
              />
              <SlidersHorizontal size={14} />
              <span className="theme-builder-text">Theme</span>
            </button>

            <Link href="/contact" className="btn btn--accent btn--sm header-cta">
              Let&apos;s talk
            </Link>

            <button
              type="button"
              className="theme-toggle"
              onClick={toggleMode}
              aria-label={
                config.mode === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              title="Toggle light/dark theme"
            >
              {config.mode === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            <button
              type="button"
              className="menu-toggle"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="mobile-drawer">
            <div className="container mobile-drawer__inner">
              <Link href="/" onClick={() => setMobileMenuOpen(false)}>
                Home
              </Link>
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <button
                type="button"
                className="outline-btn"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setDrawerOpen(true);
                }}
              >
                Live Theme Builder
              </button>
              <Link
                href="/contact"
                className="btn btn--accent"
                onClick={() => setMobileMenuOpen(false)}
              >
                Let&apos;s talk →
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
