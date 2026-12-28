"use client";

import Link from "next/link";
import { createContext, useContext, type ComponentProps, type ReactNode } from "react";
import { localizeHref, type Locale } from "@/lib/locales";

const LocaleContext = createContext<Locale>("en");

/** The URL decides the language: "/..." is English and "/ar/..." is Arabic. Each root layout sets it once. */
export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  return useContext(LocaleContext);
}

/** next/link that keeps the visitor in the current language. */
export function LocaleLink({ href, ...props }: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  return <Link href={localizeHref(href, useLocale())} {...props} />;
}
