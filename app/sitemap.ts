import type { MetadataRoute } from "next";
import { pages } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "");
  if (!siteUrl) return [];
  const privatePaths = new Set(["/app", "/driver", "/operations"]);
  return pages.filter((page) => !privatePaths.has(page.href)).map((page) => ({
    url: `${siteUrl}${page.href}`,
    lastModified: new Date()
  }));
}
