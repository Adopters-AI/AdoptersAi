import { JsonLd } from "@/components/json-ld";
import { UseCasesPage } from "@/components/use-cases-page";
import { pageMetadata } from "@/lib/seo";
import { pageJsonLd, useCasesJsonLd } from "@/lib/structured-data";

export const metadata = pageMetadata("use-cases", "en");

export default function Page() {
  return (
    <>
      <JsonLd data={pageJsonLd("use-cases", "en", "Use Cases")} />
      <JsonLd data={useCasesJsonLd("en")} />
      <UseCasesPage />
    </>
  );
}
