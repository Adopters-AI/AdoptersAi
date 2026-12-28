"use client";

import { usePathname } from "next/navigation";
import { useLocale } from "@/components/locale";
import { counterpartPath } from "@/lib/locales";

export function LanguageToggle() {
  const locale = useLocale();
  const nextLocale = locale === "en" ? "ar" : "en";

  return (
    <a
      aria-label={locale === "ar" ? "Switch to English" : "التبديل إلى العربية"}
      className="rounded-full border border-brand-green bg-brand-green px-3 py-1.5 text-[11px] font-black text-[#031915] transition hover:opacity-90"
      href={counterpartPath(usePathname(), locale)}
      hrefLang={nextLocale}
      lang={nextLocale}
    >
      {locale === "ar" ? "En" : "عربي"}
    </a>
  );
}
