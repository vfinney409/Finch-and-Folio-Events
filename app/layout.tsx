import type { Metadata } from "next";
import { business } from "./site-content";
import { organizationGraph, pageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/structured-data";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(business.website),
  ...pageMetadata("/", "Topeka Wedding Coordinator & Officiant | Finch and Folio Events", "Wedding officiant services, day-of coordination, planning guidance, and local event support in Topeka and Northeast Kansas. Explore clear pricing and a free consultation."),
  authors: [{ name: business.name }],
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body><StructuredData data={organizationGraph()} />{children}</body>
    </html>
  );
}
