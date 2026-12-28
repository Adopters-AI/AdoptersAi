import type { MetadataRoute } from "next";
import { hasArabic, pagePaths, type Locale, type PageKey } from "@/lib/locales";
import { pageLanguages, pageUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return (Object.keys(pagePaths) as PageKey[]).flatMap((page) => {
    const locales: Locale[] = hasArabic(page) ? ["en", "ar"] : ["en"];
    return locales.map((locale) => ({
      url: pageUrl(page, locale),
      alternates: { languages: pageLanguages(page) }
    }));
  });
}
