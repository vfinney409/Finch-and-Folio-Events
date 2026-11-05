import { pageMetadata } from "@/lib/seo";
import { BUSINESS_ID, SITE_URL, webPageSchema } from "@/lib/seo";
import { StructuredData } from "@/components/structured-data";
import { InteriorPage } from "@/components/interior-page";
export const metadata = pageMetadata("/about", "About Vicky Finney | Topeka Coordinator & Officiant", "Meet Vicky Finney, a Topeka-based wedding coordinator and officiant serving clients at venues throughout Topeka and Northeast Kansas.");
export default function Page() { return <><StructuredData data={{ "@context": "https://schema.org", "@graph": [{ ...webPageSchema("/about", "About Vicky Finney", "AboutPage"), mainEntity: { "@id": `${SITE_URL}/about#vicky-finney` } }, { "@type": "Person", "@id": `${SITE_URL}/about#vicky-finney`, name: "Vicky Finney", jobTitle: "Wedding coordinator and officiant", url: `${SITE_URL}/about`, image: `${SITE_URL}/assets/vicky-finney-portrait.webp`, worksFor: { "@id": BUSINESS_ID } }] }} /><InteriorPage page="about" /></>; }
