import { companyFaqs } from "@/content/faqs";
import { detailSectionsAr, detailSectionsEn, serviceLinesAr, serviceLinesEn } from "@/content/services";
import { useCaseCards, useCaseCategories } from "@/content/use-cases";
import { hasArabic, pagePaths, type Locale, type PageKey } from "@/lib/locales";
import { getPageText, pageUrl, siteName, siteUrl } from "@/lib/seo";

export const dynamic = "force-static";

const pageLinks = (locale: Locale) =>
  (Object.keys(pagePaths) as PageKey[])
    .filter((page) => locale === "en" || hasArabic(page))
    .map((page) => {
      const { title, description } = getPageText(page, locale);
      return `- [${title}](${pageUrl(page, locale)}): ${description}`;
    })
    .join("\n");

const services = (locale: Locale) => {
  const lines = locale === "ar" ? serviceLinesAr : serviceLinesEn;
  const sections = locale === "ar" ? detailSectionsAr : detailSectionsEn;
  return lines
    .map((line) => {
      const offerings = sections.find((section) => `#${section.id}` === line.anchor)?.offerings ?? [];
      const list = offerings.map((offering) => `- **${offering.title}** (${offering.duration}): ${offering.body}`);
      return [`### ${line.title} (${line.duration})`, line.body, list.join("\n")].join("\n\n");
    })
    .join("\n\n");
};

const useCases = (locale: Locale) =>
  useCaseCategories
    .filter((category) => category.id !== "all")
    .map((category) => {
      const titles = useCaseCards.filter((card) => card.category === category.id).map((card) => card[locale].title);
      return `- **${category[locale].label}**: ${titles.join(locale === "ar" ? "، " : ", ")}`;
    })
    .join("\n");

const questions = (locale: Locale) => companyFaqs[locale].map(({ q, a }) => `### ${q}\n\n${a}`).join("\n\n");

/** Plain-text summary for AI assistants (https://llmstxt.org), built from the same text as the pages. */
export function GET() {
  const body = [
    `# ${siteName}`,
    `> ${getPageText("home", "en").description}`,
    "## Key facts",
    [
      `- Name: ${siteName} (also written Adopters or AdoptersAI)`,
      "- Type: Enterprise AI systems integrator",
      "- Location: Ramallah, Palestine",
      "- Languages: English and Arabic",
      "- Clients: Enterprises and institutions",
      "- Services: AI strategy, AI professional services, AI managed services",
      "- Products: Adopters Intelligent (in development), Adopters Pulse (coming soon)",
      `- Website: ${siteUrl}`,
      "- Email: maharma@adoptersai.com",
      "- Phone: +972 598 00 11 55",
      "- LinkedIn: https://www.linkedin.com/company/adoptersai/"
    ].join("\n"),
    "## Services",
    services("en"),
    "## Reference use cases by industry",
    "These are AI patterns Adopters AI can apply, not a list of client projects.",
    useCases("en"),
    "## Questions and answers",
    questions("en"),
    "## Pages",
    pageLinks("en"),
    "## العربية",
    getPageText("home", "ar").description,
    "## الخدمات",
    services("ar"),
    "## حالات استخدام مرجعية حسب القطاع",
    useCases("ar"),
    "## أسئلة وأجوبة",
    questions("ar"),
    "## الصفحات بالعربية",
    pageLinks("ar")
  ].join("\n\n");

  return new Response(`${body}\n`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
