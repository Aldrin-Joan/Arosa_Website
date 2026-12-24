import type { MetadataRoute } from "next";
import { TREATMENTS } from "@/data/treatments";

export const dynamic = "force-static";

const BASE = "https://arosadental.example";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "/",
    "/about/",
    "/treatments/",
    "/gallery/",
    "/faq/",
    "/contact/",
    "/book/",
  ].map((path) => ({
    url: `${BASE}${path}`,
    lastModified: new Date("2026-12-21"),
    changeFrequency: "weekly" as const,
    priority: path === "/" ? 1 : 0.8,
  }));

  const txRoutes = TREATMENTS.map((tx) => ({
    url: `${BASE}/treatments/${tx.slug}/`,
    lastModified: new Date("2026-12-21"),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...staticRoutes, ...txRoutes];
}
