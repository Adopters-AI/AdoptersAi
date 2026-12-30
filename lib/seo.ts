import type { Metadata } from "next";
import { hasArabic, localizePath, pagePaths, type Locale, type PageKey } from "@/lib/locales";

export const siteUrl = "https://adoptersai.com";
export const siteName = "Adopters AI";

/** Metadata shared by the English and Arabic root layouts. Pages inherit it unless they set the same field. */
export const rootMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  // Proves domain ownership for the ChatGPT business profile. Keep it in place, or verification can lapse.
  other: { "business-profile-verification": "1kHGny2nEDI278DiroC6sBtSa35GGXxf4NsKRtQmJTg" }
};

type PageText = { title: string; description: string };

/** Search titles and descriptions. The home title is used as is; the others get " | Adopters AI" appended. */
export const pageText: Record<Exclude<PageKey, "prdi">, Record<Locale, PageText>> & { prdi: { en: PageText } } = {
  home: {
    en: {
      title: "Adopters AI | Enterprise AI Systems Integrator & Solutions",
      description:
        "Enterprise AI systems integrator in Ramallah, Palestine. Adopters AI takes organizations from AI strategy to deployed agents, platforms, and managed AI operations."
    },
    ar: {
      title: "Adopters AI | حلول وتكامل أنظمة الذكاء الاصطناعي للمؤسسات",
      description:
        "Adopters AI مكامل أنظمة ذكاء اصطناعي للمؤسسات في رام الله، فلسطين. ننقل المؤسسات من الاستراتيجية إلى وكلاء مُفعّلين ومنصات ذكاء وتشغيل مُدار للأنظمة."
    }
  },
  services: {
    en: {
      title: "Enterprise AI Consulting & Integration Services",
      description:
        "Enterprise AI services from Ramallah, Palestine: AI strategy and governance, pilots, systems integration, data platforms, MLOps, and managed operations."
    },
    ar: {
      title: "استشارات وخدمات تكامل الذكاء الاصطناعي للمؤسسات",
      description:
        "خدمات الذكاء الاصطناعي للمؤسسات من رام الله، فلسطين: الاستراتيجية والحوكمة، والمشاريع التجريبية، وتكامل الأنظمة، ومنصات البيانات، وMLOps، والتشغيل المُدار."
    }
  },
  products: {
    en: {
      title: "Adopters Intelligent: White-label AI Intelligence Platform",
      description:
        "A white-label intelligence platform that helps institutions collect data, connect relationships, and deliver decision-ready intelligence in Arabic and English."
    },
    ar: {
      title: "Adopters Intelligent: منصة ذكاء مؤسسي بعلامتك التجارية",
      description:
        "منصة تساعد المؤسسات على جمع البيانات، وربط العلاقات، وتقديم رؤى جاهزة لاتخاذ القرار بالعربية والإنجليزية تحت هويتها التجارية الخاصة."
    }
  },
  "use-cases": {
    en: {
      title: "Enterprise AI Use Cases by Industry",
      description:
        "Reference AI patterns across retail, healthcare, public sector, finance, legal, compliance, and manufacturing."
    },
    ar: {
      title: "حالات استخدام الذكاء الاصطناعي في المؤسسات",
      description:
        "استكشف تطبيقات عملية للذكاء الاصطناعي عبر قطاعات التجزئة، والرعاية الصحية، والتمويل، والقطاع العام، والتكنولوجيا، والهندسة."
    }
  },
  "ai-academy": {
    en: {
      title: "AI Academy: Practical AI Training for Teams",
      description: "Practical AI education for teams building real systems. Coming soon: join the AI Academy waitlist."
    },
    ar: {
      title: "أكاديمية الذكاء الاصطناعي: تدريب عملي للفرق",
      description:
        "تعليم وتأهيل عملي في الذكاء الاصطناعي للفرق التي تبني أنظمة حقيقية. تنطلق الأكاديمية قريباً، انضم إلى قائمة الانتظار."
    }
  },
  assessment: {
    en: {
      title: "60-Second AI Assessment",
      description: "Answer four quick questions and get a recommended AI starting point in 60 seconds."
    },
    ar: {
      title: "تقييم الذكاء الاصطناعي في 60 ثانية",
      description: "أجب عن أربعة أسئلة سريعة واحصل على توصية بنقطة الانطلاق الأنسب لمؤسستك في الذكاء الاصطناعي."
    }
  },
  prdi: {
    en: {
      title: "PRDI: Palestine Research, Development & Innovation Center",
      description:
        "Palestine Research, Development & Innovation Center: applied research turning Palestinian research into market-ready products."
    }
  },
  contact: {
    en: {
      title: "Book an Enterprise AI Consultation",
      description:
        "Contact Adopters AI in Ramallah, Palestine. We'll help you choose the right AI path: strategy, product demo, build support, or managed operations."
    },
    ar: {
      title: "احجز استشارة في الذكاء الاصطناعي للمؤسسات",
      description:
        "تواصل مع Adopters AI في رام الله، فلسطين، وسنساعدك في اختيار المسار الأنسب للذكاء الاصطناعي: استراتيجية، أو عرض منتج، أو دعم التنفيذ، أو تشغيل مُدار."
    }
  }
};

export function getPageText(page: PageKey, locale: Locale): PageText {
  return page === "prdi" ? pageText.prdi.en : pageText[page][locale];
}

export function pageUrl(page: PageKey, locale: Locale) {
  const path = localizePath(pagePaths[page], locale);
  return path === "/" ? siteUrl : siteUrl + path;
}

/** hreflang map for a page, or undefined when it exists in one language only. */
export function pageLanguages(page: PageKey) {
  if (!hasArabic(page)) return undefined;
  return { en: pageUrl(page, "en"), ar: pageUrl(page, "ar"), "x-default": pageUrl(page, "en") };
}

export function pageMetadata(page: PageKey, locale: Locale): Metadata {
  const { title, description } = getPageText(page, locale);
  const fullTitle = page === "home" ? title : `${title} | ${siteName}`;
  const url = pageUrl(page, locale);
  const image = {
    url: `${siteUrl}/og-${locale}.png`,
    width: 1200,
    height: 630,
    alt: getPageText("home", locale).title
  };

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url, languages: pageLanguages(page) },
    openGraph: {
      type: "website",
      siteName,
      title: fullTitle,
      description,
      url,
      locale: locale === "ar" ? "ar_AR" : "en_US",
      alternateLocale: hasArabic(page) ? (locale === "ar" ? "en_US" : "ar_AR") : undefined,
      images: [image]
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image] }
  };
}
