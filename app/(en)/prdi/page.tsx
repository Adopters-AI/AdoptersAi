import { JsonLd } from "@/components/json-ld";
import { PrdiPage } from "@/components/prdi-page";
import { pageMetadata } from "@/lib/seo";
import { pageJsonLd } from "@/lib/structured-data";

export const metadata = pageMetadata("prdi", "en");

export default function Page() {
  return (
    <>
      <JsonLd data={pageJsonLd("prdi", "en", "PRDI")} />
      <PrdiPage />
    </>
  );
}
