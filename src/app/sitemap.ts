import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/data/blogPosts";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://rampalla.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/services",
    "/portfolio",
    "/about",
    "/blog",
    "/resources",
    "/resume",
    "/contact",
  ].map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: now,
    changeFrequency: path === "" || path === "/blog" ? "weekly" : "monthly",
    priority: path === "" ? 1.0 : path === "/portfolio" || path === "/services" ? 0.9 : 0.8,
  }));

  const blogRoutes: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...staticRoutes, ...blogRoutes];
}
