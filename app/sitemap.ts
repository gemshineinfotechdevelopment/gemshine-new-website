import type { MetadataRoute } from "next";
import { services, site } from "@/lib/site";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, priority: 1 },
    ...services.map((s) => ({ url: `${site.url}${s.href}`, priority: 0.9 })),
    { url: `${site.url}/privacy/`, priority: 0.3 },
  ];
}
