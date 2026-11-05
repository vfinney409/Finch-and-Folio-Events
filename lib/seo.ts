import type { Metadata } from "next";
import { business, contact, eventServices, services } from "@/app/site-content";

export const SITE_URL = business.website;
export const CONTENT_UPDATED = "2026-11-05";
export const BUSINESS_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const serviceArea = [
  { "@type": "City", name: "Topeka", containedInPlace: { "@type": "State", name: "Kansas" } },
  { "@type": "AdministrativeArea", name: "Shawnee County, Kansas" },
  { "@type": "Place", name: "Northeast Kansas" },
];

export function pageMetadata(path: string, title: string, description: string, index = true): Metadata {
  const url = new URL(path, `${SITE_URL}/`).href;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website", title, description, url, siteName: business.name, locale: "en_US",
      images: [{ url: `${SITE_URL}/og.png`, width: 1200, height: 630, alt: business.name }],
    },
    twitter: { card: "summary_large_image", title, description, images: [`${SITE_URL}/og.png`] },
    robots: {
      index, follow: true,
      googleBot: { index, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    },
  };
}

export function organizationGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization", "@id": BUSINESS_ID,
        name: business.name, legalName: business.legalName, url: `${SITE_URL}/`,
        description: "Topeka-based wedding officiant services, day-of wedding coordination, planning guidance, and local event support in Northeast Kansas.",
        logo: { "@type": "ImageObject", url: `${SITE_URL}${business.logo}` },
        image: `${SITE_URL}/og.png`, email: contact.email, telephone: contact.phoneHref,
        areaServed: serviceArea, sameAs: [contact.instagramUrl],
        contactPoint: { "@type": "ContactPoint", contactType: "Wedding and event inquiries", telephone: contact.phoneHref, email: contact.email, availableLanguage: "English" },
        hasOfferCatalog: { "@id": `${SITE_URL}/services#catalog` },
      },
      { "@type": "WebSite", "@id": WEBSITE_ID, name: business.name, alternateName: "Finch & Folio Events", url: `${SITE_URL}/`, inLanguage: "en-US", publisher: { "@id": BUSINESS_ID } },
    ],
  };
}

export function webPageSchema(path: string, name: string, type = "WebPage") {
  return { "@type": type, "@id": `${SITE_URL}${path}#webpage`, url: `${SITE_URL}${path}`, name, inLanguage: "en-US", isPartOf: { "@id": WEBSITE_ID }, about: { "@id": BUSINESS_ID } };
}

export function catalogSchema() {
  return {
    "@context": "https://schema.org", "@type": "OfferCatalog", "@id": `${SITE_URL}/services#catalog`, name: "Wedding and event services in Topeka and Northeast Kansas",
    itemListElement: [
      ...services.map((service) => ({
        "@type": "Offer", price: service.amount, priceCurrency: "USD", url: `${SITE_URL}/services#${service.id}`,
        itemOffered: { "@type": "Service", name: `${service.title} — ${service.category}`, description: service.description, provider: { "@id": BUSINESS_ID }, areaServed: serviceArea },
      })),
      {
        "@type": "Offer", url: `${SITE_URL}/services#${eventServices.id}`,
        priceSpecification: { "@type": "UnitPriceSpecification", minPrice: eventServices.startingHourlyRate, priceCurrency: "USD", unitText: "hour" },
        itemOffered: { "@type": "Service", name: eventServices.name, description: `${eventServices.priceLabel}. ${eventServices.description}`, provider: { "@id": BUSINESS_ID }, areaServed: serviceArea },
      },
    ],
  };
}

export function serializeSchema(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
