import { JsonLd } from "@/components/json-ld";
import { ServicesPage } from "@/components/services-page";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const metadata = pageMetadata("services", "en");

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("services", "en", "Services")} />
      <ServicesPage />
    </>
  );
}
