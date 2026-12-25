import type { MetadataRoute } from "next";
import { getPublicSiteUrl } from "../lib/public-site-url.mjs";

const BASE = getPublicSiteUrl();

export default function robots(): MetadataRoute.Robots {
  const publicPaths = ["/", "/map", "/brief", "/about", "/mandate/", "/blueprints"];
  const privatePaths = ["/api/", "/operators", "/operators/"];
  return {
    rules: [
      {
        userAgent: ["Googlebot", "OAI-SearchBot", "Claude-SearchBot", "PerplexityBot"],
        allow: publicPaths,
        disallow: privatePaths,
      },
      { userAgent: "*", allow: publicPaths, disallow: privatePaths },
    ],
    sitemap: `${BASE}/sitemap.xml`,
  };
}
