"use client";

import { useState } from "react";
import { AnimateIn } from "@/components/animate-in";
import { JsonLd } from "@/components/json-ld";
import { useLocale } from "@/components/locale";
import { Container, Label } from "@/components/ui";
import type { Faq } from "@/content/faqs";
import { faqJsonLd } from "@/lib/structured-data";

/** Accordion plus matching FAQPage structured data. Closed answers stay in the HTML so crawlers can read them. */
export function FaqSection({ faqs, label, title }: { faqs: readonly Faq[]; label: string; title: string }) {
  const locale = useLocale();
  const isAr = locale === "ar";
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section className="bg-paper py-24 text-[#031915] md:py-[92px]">
      <JsonLd data={faqJsonLd(faqs, locale)} />
      <Container className={isAr ? "text-right" : ""}>
        <AnimateIn variant="up">
          <Label>{label}</Label>
          <h2 className="mt-5 max-w-[480px] text-[36px] font-black leading-[1.1] md:text-[44px]">
            {title}
          </h2>
        </AnimateIn>
        <div className="mt-12 divide-y divide-border-light border-t border-border-light">
          {faqs.map((faq, i) => (
            <AnimateIn delay={i * 80} key={faq.q} variant="up">
            <div>
              <button
                aria-controls={`faq-panel-${i}`}
                aria-expanded={openIndex === i}
                className="flex w-full items-center justify-between gap-8 py-5"
                id={`faq-trigger-${i}`}
                onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
                type="button"
              >
                <span className="text-[15px] font-black text-[#031915]">{faq.q}</span>
                <span aria-hidden="true" className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border-light text-sm text-[#031915]">
                  {openIndex === i ? "×" : "+"}
                </span>
              </button>
              <p
                aria-labelledby={`faq-trigger-${i}`}
                className={`pb-5 text-sm leading-6 text-muted-light ${isAr ? "pl-14" : "pr-14"}`}
                hidden={openIndex !== i}
                id={`faq-panel-${i}`}
                role="region"
              >
                {faq.a}
              </p>
            </div>
            </AnimateIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
