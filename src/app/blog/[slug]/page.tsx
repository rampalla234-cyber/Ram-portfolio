import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import HeaderNav from "@/components/HeaderNav";
import PageBreadcrumbs from "@/components/PageBreadcrumbs";
import FaqAccordion from "@/components/FaqAccordion";
import CtaBanner from "@/components/CtaBanner";
import SiteFooter from "@/components/SiteFooter";
import JsonLd from "@/components/JsonLd";
import { BLOG_POSTS, getBlogPostBySlug } from "@/data/blogPosts";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://rampalla.in";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    return { title: "Article Not Found | Ram Palla" };
  }
  return {
    title: `${post.title} | Ram Palla`,
    description: post.metaDescription,
    keywords: post.keywords,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      type: "article",
      url: `${BASE_URL}/blog/${post.slug}`,
      title: post.title,
      description: post.metaDescription,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: ["Ram Palla"],
      tags: post.keywords,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.metaDescription,
    },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  const articleSchema = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.metaDescription,
      keywords: post.keywords.join(", "),
      datePublished: post.publishedAt,
      dateModified: post.updatedAt,
      mainEntityOfPage: `${BASE_URL}/blog/${post.slug}`,
      author: {
        "@type": "Person",
        name: "Ram Palla",
        jobTitle: "Digital Marketing Executive",
        url: BASE_URL,
      },
      publisher: {
        "@type": "Person",
        name: "Ram Palla",
        url: BASE_URL,
      },
      articleSection: post.category,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${BASE_URL}/blog` },
        {
          "@type": "ListItem",
          position: 3,
          name: post.title,
          item: `${BASE_URL}/blog/${post.slug}`,
        },
      ],
    },
  ];

  return (
    <>
      <JsonLd data={articleSchema} />
      <HeaderNav />
      <main id="top">
        <section className="inner-hero">
          <div className="container">
            <PageBreadcrumbs
              items={[{ label: "Blog", href: "/blog" }, { label: post.category }]}
            />
            <div className="eyebrow">
              <span>
                {post.category.toUpperCase()} · {post.dateLabel.toUpperCase()} ·{" "}
                {post.readTime.toUpperCase()}
              </span>
            </div>
            <h1
              className="inner-hero__title"
              style={{ fontSize: "clamp(32px, 4.8vw, 60px)", maxWidth: 960 }}
            >
              {post.title}
            </h1>
            <p className="inner-hero__sub">{post.excerpt}</p>
          </div>
        </section>

        <article className="article-wrap">
          <div className="container article-layout">
            {/* Sticky Sidebar: TOC + Key Takeaways + E-E-A-T Author Card */}
            <aside className="article-aside">
              <h3>ON THIS PAGE</h3>
              <nav aria-label="Article sections" className="article-toc">
                {post.sections.map((sec, i) => (
                  <a key={i} href={`#sec-${i}`}>
                    {sec.heading}
                  </a>
                ))}
              </nav>

              <h3 style={{ marginTop: 22 }}>KEY TAKEAWAYS</h3>
              <ul>
                {post.keyTakeaways.map((tk, i) => (
                  <li key={i}>{tk}</li>
                ))}
              </ul>

              <div className="author-card">
                <div className="author-card__top">
                  <span className="author-avatar" aria-hidden="true">
                    RP
                  </span>
                  <div>
                    <strong>Ram Palla</strong>
                    <span>Digital Marketing Executive · 5+ yrs · MCA</span>
                  </div>
                </div>
                <p>
                  Practitioner across Technical SEO, AEO/GEO, ASO, Google App
                  Campaigns &amp; Meta Ads.
                </p>
                <div className="author-card__links">
                  <Link href="/resume">Resume →</Link>
                  <Link href="/about">About →</Link>
                </div>
              </div>
            </aside>

            {/* Article Main Body */}
            <div className="article-body">
              {/* AEO / AI Overview Direct Answer Box */}
              <div className="aeo-answer-box">
                <span className="aeo-answer-box__badge">
                  QUICK ANSWER · AEO &amp; AI OVERVIEW SUMMARY
                </span>
                <p>{post.aeoSummary}</p>
              </div>

              {post.sections.map((sec, idx) => (
                <section
                  key={idx}
                  id={`sec-${idx}`}
                  className="article-sec"
                  style={{ scrollMarginTop: 92 }}
                >
                  <h2>{sec.heading}</h2>

                  {sec.directAnswer && (
                    <p className="sec-direct-answer">{sec.directAnswer}</p>
                  )}

                  {sec.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}

                  {sec.table && (
                    <div className="article-table-wrap">
                      <table className="article-table">
                        {sec.table.caption && <caption>{sec.table.caption}</caption>}
                        <thead>
                          <tr>
                            {sec.table.headers.map((h) => (
                              <th key={h} scope="col">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {sec.table.rows.map((row, rIdx) => (
                            <tr key={rIdx}>
                              {row.map((cell, cIdx) => (
                                <td key={cIdx}>{cell}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {sec.bullets && (
                    <ul>
                      {sec.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  )}

                  {sec.callout && (
                    <div className="article-callout">{sec.callout}</div>
                  )}
                </section>
              ))}

              <div className="article-next-cta">
                <span>NEED HELP IMPLEMENTING THIS?</span>
                <Link href={post.relatedServiceLink.href} className="btn btn--accent">
                  {post.relatedServiceLink.label}
                </Link>
              </div>
            </div>
          </div>
        </article>

        {/* Article-Specific FAQ with FAQPage JSON-LD */}
        <FaqAccordion
          eyebrow="ARTICLE FAQ"
          title="Quick answers on"
          accent="this topic."
          subtitle="Structured directly for featured snippets and AI search clarity."
          items={post.faqs}
        />

        <section className="alt-band">
          <div className="container">
            <div className="section-head">
              <div>
                <div className="eyebrow">
                  <span>KEEP READING</span>
                </div>
                <h2 className="section-title">
                  More from <em className="serif-accent">the blog.</em>
                </h2>
              </div>
              <Link href="/blog" className="outline-btn">
                All posts →
              </Link>
            </div>

            <div className="blog-grid">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blog/${item.slug}`}
                  className="blog-card"
                >
                  <div className="blog-card__thumb">
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        letterSpacing: "0.12em",
                        opacity: 0.72,
                      }}
                    >
                      {item.category.toUpperCase()}
                    </span>
                    <span className="blog-card__metric">{item.heroMetric}</span>
                  </div>
                  <div className="blog-card__body">
                    <div className="blog-meta">
                      {item.category} · {item.dateLabel} · {item.readTime}
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.excerpt}</p>
                    <span className="blog-read">Read guide →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <CtaBanner />
        <SiteFooter />
      </main>
    </>
  );
}
