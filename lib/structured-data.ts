import { localizePath, type Locale, type PageKey } from "@/lib/locales";
import { getPageText, pageUrl, siteName, siteUrl } from "@/lib/seo";

const organizationId = `${siteUrl}/#organization`;
const provider = { "@id": organizationId };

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
        areaServed: [
          { "@type": "City", name: locale === "ar" ? "رام الله" : "Ramallah" },
          { "@type": "Country", name: locale === "ar" ? "فلسطين" : "Palestine" }
        ],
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
        "@id": `${siteUrl}/#website`,
        name: siteName,
        url: siteUrl,
        inLanguage: ["en", "ar"],
        publisher: provider
      }
    ]
  };
}

export function breadcrumbJsonLd(page: PageKey, locale: Locale, pageName: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: locale === "ar" ? "الرئيسية" : "Home", item: pageUrl("home", locale) },
      { "@type": "ListItem", position: 2, name: pageName, item: pageUrl(page, locale) }
    ]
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
      description: line.body,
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
