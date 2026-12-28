import type { ReactNode } from "react";
import { Inter, Poppins } from "next/font/google";
import localFont from "next/font/local";
import "@/app/globals.css";
import { JsonLd } from "@/components/json-ld";
import { LocaleProvider } from "@/components/locale";
import { PageTransition } from "@/components/page-transition";
import type { Locale } from "@/lib/locales";
import { siteJsonLd } from "@/lib/structured-data";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins-raw",
  display: "swap"
});

const almarai = localFont({
  src: [
    { path: "../assets/fonts/almarai-patched/AlmaraiPatched-Light.ttf", weight: "300", style: "normal" },
    { path: "../assets/fonts/almarai-patched/AlmaraiPatched-Regular.ttf", weight: "400", style: "normal" },
    { path: "../assets/fonts/almarai-patched/AlmaraiPatched-Bold.ttf", weight: "700", style: "normal" },
    { path: "../assets/fonts/almarai-patched/AlmaraiPatched-ExtraBold.ttf", weight: "800", style: "normal" }
  ],
  variable: "--font-almarai",
  display: "swap"
});

/** Shared <html> shell. English and Arabic each have their own root layout, so lang and dir are right in the server HTML. */
export function RootDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html
      className={`${inter.variable} ${poppins.variable} ${almarai.variable}`}
      dir={locale === "ar" ? "rtl" : "ltr"}
      lang={locale}
    >
      <body>
        <JsonLd data={siteJsonLd(locale)} />
        <LocaleProvider locale={locale}>
          <PageTransition>{children}</PageTransition>
        </LocaleProvider>
      </body>
    </html>
  );
}
