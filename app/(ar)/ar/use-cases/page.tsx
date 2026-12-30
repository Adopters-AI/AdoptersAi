import { JsonLd } from "@/components/json-ld";
import { UseCasesPage } from "@/components/use-cases-page";
import { pageMetadata } from "@/lib/seo";
import { pageJsonLd, useCasesJsonLd } from "@/lib/structured-data";

export const metadata = pageMetadata("use-cases", "ar");

export default function Page() {
  return (
    <>
      <JsonLd data={pageJsonLd("use-cases", "ar", "حالات الاستخدام")} />
      <JsonLd data={useCasesJsonLd("ar")} />
      <UseCasesPage />
    </>
  );
}
