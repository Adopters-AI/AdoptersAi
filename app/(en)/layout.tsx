import type { Metadata } from "next";
import type { ReactNode } from "react";
import { RootDocument } from "@/components/root-document";
import { siteUrl } from "@/lib/seo";

export const metadata: Metadata = { metadataBase: new URL(siteUrl) };

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <RootDocument locale="en">{children}</RootDocument>;
}
