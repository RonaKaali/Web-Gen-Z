import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/dapur", "/agentai", "/undangan/pasangan/*.json"],
    },
    sitemap: "https://www.webgenz.my.id/sitemap.xml",
  };
}
