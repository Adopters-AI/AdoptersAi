import { JsonLd } from "@/components/json-ld";
import { ProductsPage } from "@/components/products-page";
import { pageMetadata } from "@/lib/seo";
import { pageJsonLd } from "@/lib/structured-data";

export const metadata = pageMetadata("products", "en");

export default function Page() {
  return (
    <>
      <JsonLd data={pageJsonLd("products", "en", "Products")} />
      <ProductsPage />
    </>
  );
}
