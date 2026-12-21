import type { MetadataRoute } from "next";
import { TREATMENTS } from "@/data/treatments";

export const dynamic = "force-static";

const BASE_URL = "https://arosadental.example";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about/",
    "/treatments/",
    "/gallery/",
    "/faq/",
    "/contact/",
    "/book/",
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date("2026-12-21"),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const treatmentRoutes = TREATMENTS.map((t) => ({
    url: `${BASE_URL}/treatments/${t.slug}/`,
    lastModified: new Date("2026-12-21"),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...staticRoutes, ...treatmentRoutes];
}
