import { pageMetadata } from "@/lib/seo";
import { webPageSchema } from "@/lib/seo";
import { StructuredData } from "@/components/structured-data";
import { InteriorPage } from "@/components/interior-page";
export const metadata = pageMetadata("/contact", "Contact a Topeka Wedding Coordinator | Finch and Folio Events", "Ask about wedding officiating, day-of coordination, planning guidance, or local event support. Share your date and venue for a free consultation.");
export default async function Page({ searchParams }: { searchParams: Promise<{ service?: string | string[] }> }) {
  const { service } = await searchParams;
  return <><StructuredData data={{ "@context": "https://schema.org", ...webPageSchema("/contact", "Wedding and event inquiries", "ContactPage") }} /><InteriorPage page="contact" serviceId={typeof service === "string" ? service : undefined} /></>;
}
