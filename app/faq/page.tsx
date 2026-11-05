import { pageMetadata } from "@/lib/seo";
import { InteriorPage } from "@/components/interior-page";
import { faqs } from "@/app/site-content";
import { StructuredData } from "@/components/structured-data";
import { SITE_URL, WEBSITE_ID } from "@/lib/seo";
export const metadata = pageMetadata("/faq", "Topeka Wedding Services FAQ | Finch and Folio Events", "Get clear answers about wedding coordination, officiant packages, service prices, travel, rehearsals, and event support in Northeast Kansas.");
const structuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${SITE_URL}/faq#webpage`,
  url: `${SITE_URL}/faq`,
  isPartOf: { "@id": WEBSITE_ID },
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};
export default function Page() {
  return <><StructuredData data={structuredData} /><InteriorPage page="faq" /></>;
}
