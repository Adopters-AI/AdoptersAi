import { JsonLd } from "@/components/json-ld";
import { AssessmentPage } from "@/components/assessment-page";
import { pageMetadata } from "@/lib/seo";
import { pageJsonLd } from "@/lib/structured-data";

export const metadata = pageMetadata("assessment", "ar");

export default function Page() {
  return (
    <>
      <JsonLd data={pageJsonLd("assessment", "ar", "تقييم الذكاء الاصطناعي")} />
      <AssessmentPage />
    </>
  );
}
