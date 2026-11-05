import { readFile } from "node:fs/promises";

// The verification key is intentionally public, as required by IndexNow.
const config = JSON.parse(await readFile(new URL("../.openai/indexnow.json", import.meta.url), "utf8"));
const sitemapUrl = `https://${config.host}/sitemap.xml`;
const sitemapResponse = await fetch(sitemapUrl, { signal: AbortSignal.timeout(15000) });
if (!sitemapResponse.ok) throw new Error(`Sitemap returned HTTP ${sitemapResponse.status}`);
const sitemap = await sitemapResponse.text();
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
if (!urls.length || urls.length > 10000 || urls.some((value) => {
  const url = new URL(value);
  return url.hostname !== config.host || url.protocol !== "https:";
})) throw new Error("Sitemap must contain canonical HTTPS URLs for this site only.");

const keyResponse = await fetch(config.keyLocation, { signal: AbortSignal.timeout(15000) });
if (!keyResponse.ok || (await keyResponse.text()).trim() !== config.key) {
  throw new Error("Publish the IndexNow verification file before submitting URLs.");
}

if (!process.argv.includes("--submit")) {
  console.log(JSON.stringify({ mode: "preview", host: config.host, urls }, null, 2));
} else {
  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST", headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ ...config, urlList: urls }), signal: AbortSignal.timeout(20000),
  });
  const body = await response.text();
  console.log(JSON.stringify({ status: response.status, submittedUrls: urls.length, accepted: [200, 202].includes(response.status), body, note: "Acceptance is a notification receipt, not an indexing or ranking guarantee." }));
  if (![200, 202].includes(response.status)) process.exitCode = 1;
}
