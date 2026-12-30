import { HomePage } from "@/components/home-page";
import { JsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import { homeJsonLd } from "@/lib/structured-data";

export const metadata = pageMetadata("home", "en");

export default function Page() {
  return (
    <>
      <JsonLd data={homeJsonLd("en")} />
      <HomePage />
    </>
  );
}
