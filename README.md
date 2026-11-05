# Finch and Folio Events

Website source for Finch and Folio Events, LLC, serving Topeka and Northeast Kansas.

- Repository: https://github.com/vfinney409/Finch-and-Folio-Events
- Intended domain: https://www.finchandfolioevents.com
- Stack: React 19, TypeScript, Tailwind CSS, and Vinext on Cloudflare Workers through Sites.

## Run locally

Use Node.js 22.13.0 or newer:

```sh
npm ci
npm run dev
```

The development and production start launchers support Windows and Unix shells. The existing CI install/build scripts require Linux, Bash, `flock`, `curl`, and GNU `timeout`.

```sh
npm run build
npm test
```

The test command builds the application and runs the existing Node test suite. A successful source upload does not establish that the application has built or deployed successfully.

## Update the website

- `app/service-data.json`: business identity, services, pricing, and inclusions.
- `app/site-content.ts`: contact details, FAQs, testimonials, and shared copy.
- `app/` and `components/`: pages and shared website components.
- `public/`: logos, photographs, favicon, and social-sharing image.

See [OWNER-GUIDE.md](OWNER-GUIDE.md) for editing and inquiry-form details.

## Hosting and domain

The existing Site identity is retained in `.openai/hosting.json`. This repository stores the source; no automatic deployment from this new repository has been configured. Publish the updated source through the existing Sites hosting workflow before expecting the new branding on the live website.

Both `finchandfolioevents.com` and `www.finchandfolioevents.com` are connected with active SSL. The preferred public website is `https://www.finchandfolioevents.com`; the new apex redirects there. The former Love Bird domain still needs its Cloudflare edge redirect: see [domain-setup/REDIRECT-OLD-DOMAIN.md](domain-setup/REDIRECT-OLD-DOMAIN.md). See [domain-setup/CONNECT-CLOUDFLARE.md](domain-setup/CONNECT-CLOUDFLARE.md) for the retained new-domain DNS setup.

See [SEO-LAUNCH-CHECKLIST.md](SEO-LAUNCH-CHECKLIST.md) for Google Search Console, the existing service-area Business Profile, Bing/IndexNow, AI search access, and copy-ready business information. Search-account verification and rankings are not established by a source upload.
