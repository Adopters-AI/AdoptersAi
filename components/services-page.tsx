"use client";

import { SiteFooter, SiteHeader, type Locale } from "@/components/site-shell";
import { Button, Container, Label } from "@/components/ui";
import { AnimateIn } from "@/components/animate-in";
import { JsonLd } from "@/components/json-ld";
import { servicesJsonLd } from "@/lib/structured-data";
import { useLocale } from "@/components/locale";
import { detailSectionsAr, detailSectionsEn, serviceLinesAr, serviceLinesEn } from "@/content/services";
import watermarkLogo from "@/assets/watermark.png.png";

const pageCopy = {
  en: {
    heroLabel: "Services",
    heroTitleBefore: "One ",
    heroTitleAccent: "production",
    heroTitleAfter: " path.",
    heroBody: "Choose the right level of support: define the AI roadmap, build production systems, or operate and improve deployed AI.",
    consultation: "Book service consultation",
    compare: "Compare services",
    heroSteps: [
      ["01 · Strategy", "When direction is unclear", "Assess readiness, prioritize use cases, and define governance before delivery starts."],
      ["02 · Build", "When you are ready to implement", "Deliver pilots, integrations, data platforms, and production AI engineering."],
      ["03 · Operate", "When AI is already live", "Monitor models, retrain systems, maintain compliance, and provide support."]
    ],
    linesLabel: "Service lines",
    linesTitle: "Simple structure. Clear role for each service.",
    ctaTitle: "Not sure which service fits?",
    ctaBody: "Take the 60-second assessment to get a recommended starting point, or book a call to discuss the right sequence.",
    assessment: "Take assessment",
    bookCall: "Book a call"
  },
  ar: {
    heroLabel: "الخدمات",
    heroTitleBefore: "مسار واحد نحو ",
    heroTitleAccent: "التشغيل الفعلي",
    heroTitleAfter: "",
    heroBody: "اختر مستوى الدعم المناسب: سواء كنت بحاجة إلى وضع مخطط للذكاء الاصطناعي، أو بناء أنظمة جاهزة للإنتاج، أو تشغيل الأنظمة المنشورة وتحسينها باستمرار.",
    consultation: "احجز استشارة للخدمات",
    compare: "قارن بين الخدمات",
    heroSteps: [
      ["01 · الاستراتيجية", "عندما تكون الرؤية والتوجه غير واضحين", "قيّم الجاهزية، وحدد أولويات حالات الاستخدام، وضع إطار الحوكمة قبل بدء التنفيذ."],
      ["02 · البناء", "عندما تكون جاهزًا للتنفيذ الفعلي", "تقديم المشاريع التجريبية، وتكامل الأنظمة، ومنصات البيانات، وهندسة الذكاء الاصطناعي الإنتاجي."],
      ["03 · التشغيل", "عندما يكون الذكاء الاصطناعي قيد التشغيل الفعلي", "راقب النماذج، وأعد تدريب الأنظمة، وحافظ على الامتثال، وقدّم الدعم المستمر."]
    ],
    linesLabel: "مسارات الخدمات",
    linesTitle: "هيكل بسيط. دور محدد لكل خدمة",
    ctaTitle: "لست متأكداً من الخدمة المناسبة لمؤسستك؟",
    ctaBody: "ابدأ التقييم (خلال 60 ثانية) للحصول على ترشيح دقيق لنقطة البداية الأنسب، أو احجز موعد اتصال لمناقشة التسلسل الأمثل للتنفيذ.",
    assessment: "ابدأ التقييم",
    bookCall: "احجز موعد اتصال"
  }
} as const;

function ServiceHero({ locale }: { locale: Locale }) {
  const content = pageCopy[locale];
  const isAr = locale === "ar";

  return (
    <section className="hero-grid relative bg-brand-dark py-20 text-white md:py-[86px]">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          alt=""
          aria-hidden="true"
          className={`absolute top-0 w-[52%] max-w-[800px] select-none opacity-[0.38] ${isAr ? "left-0 -scale-x-100" : "right-0"}`}
          src={watermarkLogo.src}
        />
      </div>
      <Container className="relative z-10 grid min-h-[512px] items-start gap-12 lg:grid-cols-[1fr_0.9fr]">
        <div className="max-w-[570px]">
          <Label dark>{content.heroLabel}</Label>
          <h1
            className={`mt-8 text-balance font-black ${
              isAr ? "text-[42px] md:text-[62px]" : "text-5xl leading-[1.02] md:text-7xl"
            }`}
          >
            {content.heroTitleBefore}<span className="text-gradient-green">{content.heroTitleAccent}</span>{content.heroTitleAfter}
          </h1>
          <p className="mt-6 max-w-[570px] text-base leading-7 text-muted-dark">{content.heroBody}</p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button href="/contact">{content.consultation} {isAr ? "←" : "→"}</Button>
            <Button href="#compare" variant="outline">
              {content.compare}
            </Button>
          </div>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.035] p-4 shadow-[0_24px_70px_rgba(0,0,0,0.2)]">
          {content.heroSteps.map(([label, title, body], index) => (
            <article
              className={`p-6 ${index < 2 ? "border-b border-white/10" : ""}`}
              key={label}
            >
              <p className="text-[11px] font-black uppercase tracking-[0.16em] text-gradient-green">{label}</p>
              <h2 className="mt-3 text-2xl font-black">{title}</h2>
              <p className="mt-3 max-w-[430px] text-sm leading-6 text-muted-dark">{body}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

function ServiceLinesSection({ locale }: { locale: Locale }) {
  const content = pageCopy[locale];
  const serviceLines = locale === "ar" ? serviceLinesAr : serviceLinesEn;

  return (
    <section className="bg-brand-dark py-24 text-white md:py-[92px]" id="compare">
      <Container>
        <div>
          <Label dark>{content.linesLabel}</Label>
          <h2 className="mt-4 text-4xl font-black leading-[1.05] md:text-[42px] lg:text-5xl">
            {content.linesTitle}
          </h2>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {serviceLines.map((line, index) => (
            <AnimateIn delay={index * 120} key={line.number} variant="up">
            <a className="block h-full rounded-2xl border border-white/10 bg-[#163a33] p-8 transition hover:border-white/20 hover:bg-[#1a4038]" href={line.anchor}>
              <p className="text-[11px] font-black text-gradient-green">{line.number}</p>
              <h3 className="mt-4 text-xl font-black">{line.title}</h3>
              <p className="mt-3 min-h-20 text-sm leading-6 text-muted-dark">{line.body}</p>
              <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-brand-mint/[0.32] bg-[#0a2e27] px-[15px] py-[9px] text-xs font-normal">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-green" />
                <span className="text-white">{line.duration}</span>
              </span>
            </a>
            </AnimateIn>
          ))}
        </div>
      </Container>
    </section>
  );
}

function OfferingCard({
  offering,
  dark
}: {
  offering: (typeof detailSectionsEn)[number]["offerings"][number];
  dark: boolean;
}) {
  return (
    <article
      className={`rounded-lg p-8 ${
        dark
          ? "border border-white/10 bg-white/[0.055] text-white"
          : "border border-border-light bg-white text-[#031915]"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <p className="text-[11px] font-black text-gradient-green">{offering.code}</p>
        <span
          className={`rounded-full border px-3 py-1 text-[11px] font-bold ${
            dark ? "border-white/10 text-muted-dark" : "border-border-light text-muted-light"
          }`}
        >
          {offering.duration}
        </span>
      </div>
      <h3 className="mt-6 text-xl font-black">{offering.title}</h3>
      <p className={`mt-3 min-h-14 text-sm leading-6 ${dark ? "text-muted-dark" : "text-muted-light"}`}>
        {offering.body}
      </p>
      <div className={`mt-7 border-t pt-5 text-sm leading-6 ${dark ? "border-white/10 text-muted-dark" : "border-border-light text-muted-light"}`}>
        <span className="me-3 inline-block h-1.5 w-1.5 rounded-full bg-brand-green align-middle" />
        {offering.outcome}
      </div>
    </article>
  );
}

function DetailSection({ locale, section }: { locale: Locale; section: (typeof detailSectionsEn)[number] }) {
  const dark = section.theme === "dark";
  const isAr = locale === "ar";

  return (
    <section className={`${dark ? "bg-brand-dark text-white" : "bg-paper text-[#031915]"} py-24 md:py-[92px]`} id={section.id}>
      <Container className={isAr ? "text-right" : ""}>
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-[56px]">
          <div>
            <Label dark={dark}>{section.label}</Label>
            <h2 className="mt-6 max-w-[560px] text-balance text-4xl font-black leading-[1.05] md:text-5xl">
              {section.title}
            </h2>
            <div className="mt-6 flex flex-wrap gap-8">
              {section.stats.map(([label, value]) => (
                <div key={label}>
                  <p className={`text-[10px] font-black uppercase tracking-[0.16em] ${dark ? "text-muted-dark" : "text-muted-light"}`}>
                    {label}
                  </p>
                  <p className="mt-1 text-sm font-black">{value}</p>
                </div>
              ))}
            </div>
          </div>
          <p className={`max-w-[500px] text-base leading-7 ${dark ? "text-muted-dark" : "text-muted-light"}`}>
            {section.body}
          </p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {section.offerings.map((offering, index) => (
            <AnimateIn delay={index * 100} key={offering.code} variant="up">
              <OfferingCard dark={dark} offering={offering} />
            </AnimateIn>
          ))}
        </div>
      </Container>
    </section>
  );
}

function ServicesCTA({ locale }: { locale: Locale }) {
  const content = pageCopy[locale];

  return (
    <section className="bg-brand-dark py-24" id="consultation">
      <Container>
        <div className="overflow-hidden rounded-2xl bg-[linear-gradient(100deg,#52f35f_0%,#46ef93_58%,#55efbd_100%)] p-8 text-[#031915] md:p-14">
          <div className="grid gap-8 md:grid-cols-[1fr_345px] md:items-center">
            <div>
              <h2 className="text-4xl font-black md:text-5xl">{content.ctaTitle}</h2>
              <p className="mt-4 max-w-[700px] text-sm font-semibold leading-6 text-[#083429] opacity-80">
                {content.ctaBody}
              </p>
            </div>
            <div className="grid gap-3">
              <Button className="w-full !text-white" href="/assessment" variant="dark">
                {content.assessment} {locale === "ar" ? "←" : "→"}
              </Button>
              <Button className="w-full" href="/contact" variant="light">
                {content.bookCall}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function ServicesPage() {
  const locale = useLocale();
  const detailSections = locale === "ar" ? detailSectionsAr : detailSectionsEn;

  return (
    <div dir={locale === "ar" ? "rtl" : "ltr"} lang={locale}>
      <SiteHeader active="Services" />
      <main>
        <JsonLd data={servicesJsonLd(locale === "ar" ? serviceLinesAr : serviceLinesEn, detailSections, locale)} />
        <ServiceHero locale={locale} />
        <ServiceLinesSection locale={locale} />
        {detailSections.map((section) => (
          <DetailSection key={section.label} locale={locale} section={section} />
        ))}
        <ServicesCTA locale={locale} />
      </main>
      <SiteFooter />
    </div>
  );
}
