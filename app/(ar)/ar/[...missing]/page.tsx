import { notFound } from "next/navigation";

/** Sends unknown URLs to this language's 404 page. Needed because the site has two root layouts. */
export default function Page() {
  notFound();
}
