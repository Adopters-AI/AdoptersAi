import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

// "*" already lets these in. They are named so it stays a visible decision that AI assistants may read the site.
const aiCrawlers = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended"
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/api/" },
      { userAgent: aiCrawlers, allow: "/", disallow: "/api/" }
    ],
    sitemap: `${siteUrl}/sitemap.xml`
  };
}
