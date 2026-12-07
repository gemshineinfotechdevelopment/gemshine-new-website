import type { MetadataRoute } from "next";
import { services, site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-07T00:00:00.000Z");
  return [
    { url: `${site.url}/`, lastModified, priority: 1 },
    ...services.map((s) => ({ url: `${site.url}${s.href}`, lastModified, priority: 0.9 })),
    { url: `${site.url}/privacy/`, lastModified, priority: 0.3 },
    { url: `${site.url}/terms/`, lastModified, priority: 0.3 },
  ];
}
