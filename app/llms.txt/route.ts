import { companyFaqs } from "@/content/faqs";
import { hasArabic, pagePaths, type Locale, type PageKey } from "@/lib/locales";
import { getPageText, pageUrl, siteName } from "@/lib/seo";

export const dynamic = "force-static";

/** Plain-text summary for AI assistants (https://llmstxt.org), built from the same text as the pages. */
export function GET() {
  const pages = Object.keys(pagePaths) as PageKey[];
  const links = (locale: Locale) =>
    pages
      .filter((page) => locale === "en" || hasArabic(page))
      .map((page) => {
        const { title, description } = getPageText(page, locale);
        return `- [${title}](${pageUrl(page, locale)}): ${description}`;
      });

  const body = [
    `# ${siteName}`,
    `> ${getPageText("home", "en").description}`,
    "## Pages",
    links("en").join("\n"),
    "## Pages in Arabic",
    links("ar").join("\n"),
    "## Questions and answers",
    companyFaqs.en.map(({ q, a }) => `### ${q}\n\n${a}`).join("\n\n")
  ].join("\n\n");

  return new Response(`${body}\n`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
