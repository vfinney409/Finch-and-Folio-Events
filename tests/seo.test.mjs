import assert from "node:assert/strict";
import test from "node:test";

const base = "https://www.finchandfolioevents.com";
const guides = ["wedding-officiant-topeka", "day-of-wedding-coordination-topeka", "wedding-planning-guidance-topeka", "event-coordination-topeka"];
const pages = ["/", "/about", "/services", "/process", "/gallery", "/testimonials", "/faq", "/contact", ...guides.map(slug => `/services/${slug}`)];

async function request(path, origin = "http://localhost") {
  const { default: worker } = await import("../dist/server/index.js");
  return worker.fetch(new Request(new URL(path, origin)), { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } }, { waitUntil() {}, passThroughOnException() {} });
}

function schemaBlocks(html) {
  return [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1]));
}

test("all search landing pages render unique titles, self canonicals, sharing URLs, and indexable HTML", async () => {
  const titles = new Set();
  for (const path of pages) {
    const response = await request(path);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    const title = html.match(/<title>(.*?)<\/title>/)?.[1];
    assert.ok(title, `Missing title: ${path}`);
    assert.ok(!titles.has(title), `Duplicate title: ${path}`);
    titles.add(title);
    assert.ok(html.includes(`rel="canonical" href="${base}${path}"`), `Canonical: ${path}`);
    assert.ok(html.includes(`property="og:url" content="${base}${path}"`), `Sharing URL: ${path}`);
    assert.match(html, /name="description" content="[^"]+"/);
    assert.doesNotMatch(html, /name="robots" content="[^"]*noindex/);
    assert.equal([...html.matchAll(/<h1\b/g)].length, 1, `Heading count: ${path}`);
    const schemas = schemaBlocks(html).flatMap(block => block["@graph"] ?? [block]);
    const organization = schemas.find(item => item["@type"] === "Organization");
    assert.equal(organization?.name, "Finch and Folio Events");
    assert.equal(organization?.telephone, "+17852600497");
    assert.equal(organization?.address, undefined, "Do not invent a public office address");
    assert.equal(organization?.aggregateRating, undefined, "Do not invent ratings");
  }
});

test("service pages expose matching service, price, breadcrumb, FAQ, and inquiry information", async () => {
  for (const slug of guides) {
    const html = await (await request(`/services/${slug}`)).text();
    const schemas = schemaBlocks(html).flatMap(block => block["@graph"] ?? [block]);
    const service = schemas.find(item => item["@type"] === "Service");
    assert.equal(service?.provider?.["@id"], `${base}/#organization`);
    assert.equal(schemas.find(item => item["@type"] === "BreadcrumbList")?.itemListElement?.length, 3);
    const faq = schemas.find(item => item["@type"] === "FAQPage");
    assert.equal(faq?.mainEntity?.length, 3);
    for (const question of faq.mainEntity) assert.ok(html.includes(question.name));
    assert.match(html, /href="\/contact\?service=/);
  }
  const coordination = await (await request("/services/day-of-wedding-coordination-topeka")).text();
  assert.ok(coordination.includes("$750"));
  assert.ok(coordination.includes("$1,100"));
  assert.ok(coordination.includes("six total hours"));
});

test("sitemap, robots, private confirmation page, and missing pages have correct discovery behavior", async () => {
  const sitemap = await (await request("/sitemap.xml")).text();
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  assert.deepEqual(urls, pages.map(path => base + path));
  assert.doesNotMatch(sitemap, /thank-you|changefreq|priority/);
  const robots = await (await request("/robots.txt")).text();
  assert.match(robots, /User-agent: OAI-SearchBot\nAllow: \//);
  assert.ok(robots.includes(`Sitemap: ${base}/sitemap.xml`));
  const confirmation = await (await request("/thank-you")).text();
  assert.match(confirmation, /name="robots" content="noindex/);
  assert.ok(confirmation.includes(`rel="canonical" href="${base}/thank-you"`));
  assert.equal((await request("/services/unknown-service")).status, 404);
  assert.equal((await request("/missing-page-check")).status, 404);
});

test("public domain variants permanently redirect while preserving page paths and queries", async () => {
  for (const origin of ["https://finchandfolioevents.com", "https://www.lovebirdbyvfinney.com", "https://lovebirdbyvfinney.com", "http://www.finchandfolioevents.com"]) {
    const response = await request("/services?source=seo", origin);
    assert.equal(response.status, 308, origin);
    assert.equal(response.headers.get("location"), `${base}/services?source=seo`);
  }
});
