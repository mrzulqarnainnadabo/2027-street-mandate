import type { MetadataRoute } from "next";
import { getPublicSiteUrl } from "../lib/public-site-url.mjs";
import { getPublishedPulse } from "../lib/notion";

const BASE = getPublicSiteUrl();
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  let publishedMandateUrls: MetadataRoute.Sitemap = [];
  try {
    const published = await getPublishedPulse();
    publishedMandateUrls = published.voices.map((voice) => ({
      url: `${BASE}/mandate/${encodeURIComponent(voice.id)}`,
      changeFrequency: "weekly",
      priority: 0.6,
    }));
  } catch {
    // Preserve the stable public landing-page sitemap during a Notion outage.
  }
  return [
    { url: BASE, lastModified: now, changeFrequency: "daily", priority: 1 },
    { url: `${BASE}/map`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/brief`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${BASE}/blueprints`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${BASE}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/explore`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${BASE}/intelligence`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${BASE}/learn`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/methodology`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/profiles`, lastModified: now, changeFrequency: "weekly", priority: 0.6 },
    { url: `${BASE}/states`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    ...publishedMandateUrls,
  ];
}
