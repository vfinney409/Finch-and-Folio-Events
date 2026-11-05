import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { StructuredData } from "@/components/structured-data";
import { business, eventServices, services } from "@/app/site-content";
import { serviceGuides } from "@/app/service-guides";
import { BUSINESS_ID, SITE_URL, pageMetadata, serviceArea, webPageSchema } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return serviceGuides.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const guide = serviceGuides.find((item) => item.slug === slug);
  if (!guide) notFound();
  return pageMetadata(`/services/${slug}`, guide.title, guide.description);
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const guide = serviceGuides.find((item) => item.slug === slug);
  if (!guide) notFound();
  const path = `/services/${slug}`;
  const packages = services.filter((service) => guide.packageIds.includes(service.id));
  const inquiryService = packages[0]?.id ?? eventServices.id;
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      { ...webPageSchema(path, guide.heading), mainEntity: { "@id": `${SITE_URL}${path}#service` } },
      { "@type": "Service", "@id": `${SITE_URL}${path}#service`, name: guide.heading, description: guide.lead, url: `${SITE_URL}${path}`, provider: { "@id": BUSINESS_ID }, areaServed: serviceArea, offers: packages.length ? packages.map((service) => ({ "@type": "Offer", name: service.title, price: service.amount, priceCurrency: "USD", url: `${SITE_URL}/services#${service.id}` })) : [{ "@type": "Offer", url: `${SITE_URL}/services#${eventServices.id}`, priceSpecification: { "@type": "UnitPriceSpecification", minPrice: eventServices.startingHourlyRate, priceCurrency: "USD", unitText: "hour" }, description: eventServices.priceLabel }] },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
        { "@type": "ListItem", position: 3, name: guide.heading, item: `${SITE_URL}${path}` },
      ] },
      { "@type": "FAQPage", mainEntity: guide.faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) },
    ],
  };
  return (
    <main>
      <StructuredData data={graph} />
      <SiteHeader />
      <section className="page-heading service-guide-heading">
        <nav className="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/services">Services</a><span aria-hidden="true">/</span><span>{guide.heading}</span></nav>
        <p className="eyebrow">TOPEKA · SHAWNEE COUNTY · NORTHEAST KANSAS</p>
        <h1>{guide.heading}</h1><p className="lead">{guide.lead}</p>
      </section>
      <section className="service-guide-body section-pad">
        <article>
          <h2>Support that fits your plans</h2>
          {guide.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <h2>{packages.length ? "Services and prices" : "Hourly event support"}</h2>
          {packages.length ? packages.map((service) => <section className="guide-package" key={service.id}>
            <h3>{service.title} — {service.price}</h3><p>{service.description}</p>
            {service.consultation && <p>{service.consultation}</p>}
            {service.features.length > 0 && <ul>{service.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>}
            <a className="text-link" href={`/services#${service.id}`}>Read all inclusions and service conditions</a>
          </section>) : <p>{eventServices.priceLabel}. {eventServices.inquiryText}</p>}
          <h2>Questions about this service</h2>
          {guide.faqs.map((faq) => <section className="guide-question" key={faq.question}><h3>{faq.question}</h3><p>{faq.answer}</p></section>)}
          <p>Based in Topeka, {business.name} travels to clients&apos; venues. Travel within Topeka and Shawnee County is included; additional travel is priced separately. <a href="/faq">Read the travel and booking FAQs.</a></p>
        </article>
        <aside className="service-guide-aside">
          <h2>Start with a conversation.</h2><p>Share your date, venue or city, and the support you need. Your free consultation comes before an agreement or retainer.</p>
          <a className="guide-cta" href={`/contact?service=${inquiryService}#inquiry-form`}>Ask about your date</a>
          <a className="text-link" href="/about">Meet Vicky Finney</a>
          <nav aria-label="Related services"><h3>Explore other services</h3>{serviceGuides.filter((item) => item.slug !== slug).map((item) => <a key={item.slug} href={`/services/${item.slug}`}>{item.heading}</a>)}</nav>
        </aside>
      </section>
      <SiteFooter />
    </main>
  );
}
