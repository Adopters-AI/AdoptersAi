export type Locale = "en" | "ar";

/** Every public page. The PRDI page has no Arabic copy, so it exists in English only. */
export const pagePaths = {
  home: "/",
  services: "/services",
  products: "/products",
  "use-cases": "/use-cases",
  "ai-academy": "/ai-academy",
  assessment: "/assessment",
  prdi: "/prdi",
  contact: "/contact"
} as const;

export type PageKey = keyof typeof pagePaths;

const englishOnlyPaths = new Set<string>([pagePaths.prdi]);
const knownPaths = new Set<string>(Object.values(pagePaths));

export function hasArabic(page: PageKey) {
  return !englishOnlyPaths.has(pagePaths[page]);
}

/** Path of a page in a given language: "/services" -> "/ar/services". */
export function localizePath(path: string, locale: Locale) {
  if (locale === "en" || englishOnlyPaths.has(path)) return path;
  return path === "/" ? "/ar" : `/ar${path}`;
}

/** Same as localizePath for full hrefs. Anchors, mailto:, tel: and external links are left alone. */
export function localizeHref(href: string, locale: Locale) {
  const match = /^(\/(?!\/)[^?#]*)(.*)$/.exec(href);
  return match ? localizePath(match[1], locale) + match[2] : href;
}

/** Where the language toggle goes: the same page in the other language, or its home page if there is none. */
export function counterpartPath(pathname: string, locale: Locale) {
  const next: Locale = locale === "en" ? "ar" : "en";
  const basePath = locale === "ar" ? pathname.replace(/^\/ar(?=\/|$)/, "") || "/" : pathname;
  if (!knownPaths.has(basePath) || englishOnlyPaths.has(basePath)) return localizePath("/", next);
  return localizePath(basePath, next);
}
