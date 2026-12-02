import { pageMetadata } from "@/lib/seo";
import { catalogSchema, webPageSchema } from "@/lib/seo";
import { StructuredData } from "@/components/structured-data";
import { InteriorPage } from "@/components/interior-page";
export const metadata = pageMetadata("/services", "Topeka Wedding & Event Services and Prices | Finch and Folio", "Compare comprehensive wedding planning and coordination for $3,200, officiant packages from $175, custom ceremonies for $450, day-of coordination for $750, planning guidance for $150, and hourly event support.");
export default function Page() { return <><StructuredData data={catalogSchema()} /><StructuredData data={{ "@context": "https://schema.org", ...webPageSchema("/services", "Wedding and event services in Topeka") }} /><InteriorPage page="services" /></>; }
