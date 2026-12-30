import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      // Explicitly welcome AI / LLM crawlers so the site is readable by
      // AI tools, search engines and answer engines.
      {
        userAgent: [
          "Googlebot",
          "GoogleOther",
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "ClaudeBot",
          "PerplexityBot",
          "Anthropic-ai",
          "Applebot",
          "Bingbot",
          "Yandex",
          "Baiduspider",
          "Claude-Web",
          "Google-Extended",
          "Applebot-Extended",
          "CCBot",
          "Meta-ExternalAgent",
          "Amazonbot",
          "Bytespider",
        ],
        allow: "/",
      },
    ],
    sitemap: "https://www.svstudios.co.in/sitemap.xml",
    host: "https://www.svstudios.co.in",
  };
}