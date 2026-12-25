import type { MetadataRoute } from "next";
import { getPublicSiteUrl } from "../lib/public-site-url.mjs";

const BASE = getPublicSiteUrl();

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: ["Googlebot", "OAI-SearchBot", "Claude-SearchBot", "PerplexityBot"],
        allow: ["/", "/map", "/brief", "/about", "/mandate/", "/blueprints", "/explore", "/intelligence", "/learn", "/methodology", "/profiles", "/states"],
        disallow: ["/api/", "/operators", "/operators/"],
      },
      {
        userAgent: "*",
        allow: ["/", "/map", "/brief", "/about", "/mandate/", "/blueprints"],
        disallow: ["/api/", "/operators", "/operators/"],
      },
    ],
    sitemap: `${BASE}/sitemap.xml`,
  };
}
