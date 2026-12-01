"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { RAM_PROFILE } from "@/data/ramPortfolio";

export default function SiteFooter() {
  const footerRef = useRef<HTMLElement>(null);
  const { scrollYProgress: footerProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });
  const smoothFooter = useSpring(footerProgress, {
    stiffness: 110,
    damping: 26,
  });
  const wordmarkY = useTransform(smoothFooter, [0, 1], [64, 0]);
  const wordmarkOpacity = useTransform(smoothFooter, [0, 0.7], [0.22, 1]);

  return (
    <>
      <footer className="site-footer" ref={footerRef}>
        <div className="container">
          <div className="footer-top">
            <div className="footer-bio">
              <p className="footer-tagline">
                Results-driven Digital Marketing Executive with 5+ years in SEO,
                ASO, Google App &amp; Search Ads, and Meta Ads.
              </p>
              <p className="footer-direct">
                Call or WhatsApp:{" "}
                <a href={RAM_PROFILE.phoneHref}>+91 {RAM_PROFILE.phone}</a> ·{" "}
                <a href={`mailto:${RAM_PROFILE.email}`}>{RAM_PROFILE.email}</a>
              </p>
            </div>

            <div className="footer-cols">
              <div className="footer-col">
                <span className="footer-col__head">PAGES</span>
                <Link href="/">Home</Link>
                <Link href="/services">Services</Link>
                <Link href="/portfolio">Portfolio</Link>
                <Link href="/about">About</Link>
                <Link href="/blog">Blog</Link>
                <Link href="/resources">Resources</Link>
                <Link href="/resume">Resume</Link>
                <Link href="/contact">Contact</Link>
              </div>
              <div className="footer-col">
                <span className="footer-col__head">CONNECT</span>
                <a
                  href={RAM_PROFILE.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp
                </a>
                <a href={`mailto:${RAM_PROFILE.email}`}>Email Ram</a>
                <a href={RAM_PROFILE.phoneHref}>Call {RAM_PROFILE.phone}</a>
              </div>
            </div>
          </div>

          <motion.div
            className="footer-wordmark"
            style={{ y: wordmarkY, opacity: wordmarkOpacity }}
            aria-hidden="true"
          >
            Ram Palla<span className="brand-dot">.</span>
          </motion.div>

          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} Ram Palla · Digital Marketing
              Executive
            </span>
            <span>{RAM_PROFILE.shortLocation}</span>
          </div>
        </div>
      </footer>

      <a
        href={RAM_PROFILE.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-fab"
        aria-label="Chat with Ram Palla on WhatsApp"
        title="Chat on WhatsApp"
      >
        <svg
          viewBox="0 0 24 24"
          width="24"
          height="24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.8 14.02c-.24.68-1.42 1.3-1.97 1.38-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.29-5.06-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.38.79-.38.2 0 .4.01.57.01.18.01.43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.53-.15.15-.31.31-.13.61.18.3.8 1.32 1.72 2.14 1.18 1.05 2.18 1.38 2.48 1.53.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.07.13.07.75-.17 1.43Z" />
        </svg>
      </a>
    </>
  );
}
