import { useCaseCards, useCaseCategories } from "@/content/use-cases";
import { localizePath, type Locale, type PageKey } from "@/lib/locales";
import { getPageText, pageUrl, siteName, siteUrl } from "@/lib/seo";

const organizationId = `${siteUrl}/#organization`;
const websiteId = `${siteUrl}/#website`;
const provider = { "@id": organizationId };

const areaServed = (locale: Locale) => [
  { "@type": "City", name: locale === "ar" ? "رام الله" : "Ramallah" },
  { "@type": "Country", name: locale === "ar" ? "فلسطين" : "Palestine" }
];

/** Topics the services and products pages cover. Do not list anything the site does not offer. */
const expertise: Record<Locale, string[]> = {
  en: [
    "Enterprise AI",
    "AI systems integration",
    "AI strategy and roadmaps",
    "AI readiness assessment",
    "AI governance and compliance",
    "AI agents",
    "Data platform engineering",
    "MLOps",
    "AI managed services",
    "GraphRAG and knowledge graphs",
    "Arabic natural language processing"
  ],
  ar: [
    "الذكاء الاصطناعي للمؤسسات",
    "تكامل أنظمة الذكاء الاصطناعي",
    "استراتيجية الذكاء الاصطناعي",
    "تقييم جاهزية الذكاء الاصطناعي",
    "حوكمة الذكاء الاصطناعي والامتثال",
    "وكلاء الذكاء الاصطناعي",
    "هندسة منصات البيانات",
    "MLOps",
    "الخدمات المُدارة للذكاء الاصطناعي",
    "GraphRAG والرسوم البيانية المعرفية",
    "معالجة اللغة العربية"
  ]
};

/** Company facts: what the site already states, plus the legal name and LinkedIn page confirmed by the company. */
export function siteJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: siteName,
        legalName: "Adopters AI",
        alternateName: ["Adopters", "AdoptersAI"],
        url: siteUrl,
        logo: `${siteUrl}/logo.png`,
        sameAs: ["https://www.linkedin.com/company/adoptersai/"],
        description: getPageText("home", locale).description,
        knowsAbout: expertise[locale],
        email: "maharma@adoptersai.com",
        telephone: "+972598001155",
        address: { "@type": "PostalAddress", addressLocality: "Ramallah", addressCountry: "PS" },
        areaServed: areaServed(locale),
        slogan: locale === "ar" ? "مكامل أنظمة الذكاء الاصطناعي للمؤسسات" : "Enterprise AI systems integrator",
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          email: "maharma@adoptersai.com",
          telephone: "+972598001155",
          url: pageUrl("contact", locale),
          availableLanguage: ["en", "ar"]
        }
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: siteName,
        url: siteUrl,
        inLanguage: ["en", "ar"],
        publisher: provider
      }
    ]
  };
}

const pageTypes: Partial<Record<PageKey, string>> = { contact: "ContactPage", "use-cases": "CollectionPage" };

/** Describes one page and ties it to the site and the company. */
function webPage(page: PageKey, locale: Locale) {
  const { title, description } = getPageText(page, locale);
  const url = pageUrl(page, locale);
  return {
    "@type": pageTypes[page] ?? "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: locale,
    isPartOf: { "@id": websiteId },
    publisher: provider,
    primaryImageOfPage: { "@type": "ImageObject", url: `${siteUrl}/og-${locale}.png`, width: 1200, height: 630 }
  };
}

export function homeJsonLd(locale: Locale) {
  return { "@context": "https://schema.org", ...webPage("home", locale), about: provider };
}

export function pageJsonLd(page: PageKey, locale: Locale, pageName: string) {
  const breadcrumbId = `${pageUrl(page, locale)}#breadcrumb`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      { ...webPage(page, locale), breadcrumb: { "@id": breadcrumbId } },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: locale === "ar" ? "الرئيسية" : "Home", item: pageUrl("home", locale) },
          { "@type": "ListItem", position: 2, name: pageName, item: pageUrl(page, locale) }
        ]
      }
    ]
  };
}

/** The reference use cases listed on the use cases page. These are patterns, not client projects. */
export function useCasesJsonLd(locale: Locale) {
  const industry = (id: string) => useCaseCategories.find((category) => category.id === id)?.[locale].label;
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: getPageText("use-cases", locale).title,
    numberOfItems: useCaseCards.length,
    itemListElement: useCaseCards.map((card, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: `${card[locale].title} (${industry(card.category)})`,
      description: card[locale].body
    }))
  };
}

export function faqJsonLd(faqs: readonly { q: string; a: string }[], locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: faqs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a }
    }))
  };
}

export function servicesJsonLd(
  lines: readonly { title: string; body: string; anchor: string }[],
  sections: readonly { id: string; offerings: readonly { title: string; body: string }[] }[],
  locale: Locale
) {
  return {
    "@context": "https://schema.org",
    "@graph": lines.map((line) => ({
      "@type": "Service",
      "@id": `${siteUrl}${localizePath("/services", locale)}${line.anchor}`,
      name: line.title,
      serviceType: line.title,
      description: line.body,
      areaServed: areaServed(locale),
      audience: { "@type": "BusinessAudience", name: locale === "ar" ? "المؤسسات" : "Enterprises and institutions" },
      url: `${pageUrl("services", locale)}${line.anchor}`,
      provider,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: line.title,
        itemListElement: (sections.find((section) => `#${section.id}` === line.anchor)?.offerings ?? []).map((offering) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: offering.title, description: offering.body }
        }))
      }
    }))
  };
}

export function productJsonLd(description: string, features: readonly string[], locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Adopters Intelligent",
    description,
    url: pageUrl("products", locale),
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    inLanguage: ["en", "ar"],
    featureList: features,
    publisher: provider
  };
}
