import { pageMetadata } from "@/lib/seo";
import { InteriorPage } from "@/components/interior-page";
export const metadata = pageMetadata("/gallery", "Kansas Wedding & Event Gallery | Finch and Folio Events", "Explore the people and moments behind Finch and Folio Events, providing wedding officiant services and coordination in Topeka and Northeast Kansas.");
export default function Page() { return <InteriorPage page="gallery" />; }
