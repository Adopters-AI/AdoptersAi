import { JsonLd } from "@/components/json-ld";
import { AiAcademyPage } from "@/components/ai-academy-page";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const metadata = pageMetadata("ai-academy", "ar");

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("ai-academy", "ar", "أكاديمية الذكاء الاصطناعي")} />
      <AiAcademyPage />
    </>
  );
}
