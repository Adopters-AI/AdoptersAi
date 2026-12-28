import { JsonLd } from "@/components/json-ld";
import { ContactPage } from "@/components/contact-page";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const metadata = pageMetadata("contact", "en");

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("contact", "en", "Contact")} />
      <ContactPage />
    </>
  );
}
