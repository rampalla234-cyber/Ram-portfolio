"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { BLOG_POSTS } from "@/data/blogPosts";

const CATEGORIES = [
  "All",
  "SEO & GEO",
  "Technical SEO",
  "SEO Strategy",
  "ASO & App Growth",
  "Google App Ads",
  "Meta Ads",
] as const;

export default function BlogIndexClient() {
  const [selected, setSelected] = useState<(typeof CATEGORIES)[number]>("All");

  const filtered =
    selected === "All"
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === selected);

  return (
    <section className="blog-section">
      <div className="container">
        <div
          className="filter-bar"
          role="group"
          aria-label="Filter articles by topic"
          style={{ marginBottom: 32 }}
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-btn ${selected === cat ? "is-active" : ""}`}
              aria-pressed={selected === cat}
              onClick={() => setSelected(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div className="blog-grid" layout>
          <AnimatePresence mode="popLayout">
            {filtered.map((post) => (
              <motion.div
                key={post.slug}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.28 }}
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="blog-card"
                  style={{ height: "100%" }}
                >
                  <div className="blog-card__thumb">
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        letterSpacing: "0.12em",
                        opacity: 0.78,
                      }}
                    >
                      {post.category.toUpperCase()}
                    </span>
                    <span className="blog-card__metric">{post.heroMetric}</span>
                  </div>
                  <div className="blog-card__body">
                    <div className="blog-meta">
                      {post.category} · {post.dateLabel} · {post.readTime}
                    </div>
                    <h3>{post.title}</h3>
                    <p>{post.excerpt}</p>
                    <span className="blog-read">Read guide →</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
