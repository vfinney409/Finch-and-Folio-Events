# Finch and Folio Events: Google and AI search launch

This guide separates the website work from the account actions that require the business owner's Google, Bing, or Cloudflare access. Search engines decide when to crawl, index, and show a page. Submission and structured data do not guarantee rankings or AI recommendations.

## Business facts to keep consistent

| Field | Value |
| --- | --- |
| Public business name | Finch and Folio Events |
| Legal name | Finch and Folio Events, LLC |
| Preferred website | https://www.finchandfolioevents.com/ |
| Contact page | https://www.finchandfolioevents.com/contact |
| Telephone | 785-260-0497 |
| Email | victoria.finney91@gmail.com |
| Service area | Topeka, Shawnee County, and Northeast Kansas |
| Business model | Service-area business; travels to clients' venues |
| Existing Instagram | https://www.instagram.com/lovebirdweddingsbyvfinney/ |
| Google Business Profile | An existing profile was confirmed by the owner; its link and current name were not supplied |
| Public office address / business hours | Not supplied; not invented or published |

Use the same real business name, website, telephone, service descriptions, and service area across the website and public profiles. Update the Instagram display name and website link when appropriate; the website currently retains the existing account rather than inventing a new handle.

## Website work included in this update

- Unique page titles, descriptions, canonical links, and Open Graph/Twitter sharing metadata.
- Four substantive service pages with current prices, inclusions, boundaries, visible FAQs, related links, and inquiry links.
- Organization, WebSite, WebPage, Person, Service, OfferCatalog, FAQ, and breadcrumb structured data where relevant. No invented address, hours, ratings, reviews, credentials, or customer events.
- A 12-page XML sitemap using canonical URLs and a source-maintained content update date.
- Public search crawling allowed, including OpenAI's OAI-SearchBot. CDN/firewall access still needs to permit real crawler requests.
- The inquiry-confirmation page remains noindex and is excluded from the sitemap.
- A verified permanent redirect from the new apex to the preferred www domain, preserving paths and queries. The application also handles the former hostnames, but the old domain currently still serves the older website: its Cloudflare redirect rule still needs to be configured. See `domain-setup/REDIRECT-OLD-DOMAIN.md`.
- Public IndexNow ownership file and a submission script for Bing and participating search engines. This does not submit to Google.
- The confirmed-working Formspree inquiry endpoint is retained.

The Organization type describes the service-area business without publishing a fictitious storefront. Do not add a home address to public website markup just to pursue a local-business rich result. FAQ markup describes the questions visible on the page; it is not a promise of FAQ rich results in Google.

## 1. Verify the domain in Google Search Console

1. Open https://search.google.com/search-console using the Google account that should own the business's search data.
2. Add a **Domain** property: `finchandfolioevents.com` (no https, www, or slash).
3. Use Google's DNS verification instructions. If Google offers a Cloudflare authorization flow, review and complete it. Otherwise copy the exact TXT value beginning `google-site-verification=`.
4. In Cloudflare, select the domain and add a TXT record with name `@` and the exact Google-provided value. Keep the other website, email, and domain-verification records.
5. Return to Search Console and click Verify. Leave the verification record in place after success.

Do not reuse the `_openai-site-verification` records for Google. They serve a different verification system. Never invent a Google verification value. A Domain property covers the www/apex and HTTP/HTTPS variants.

### Submit the sitemap

In the verified property, open **Sitemaps** and submit:

```text
https://www.finchandfolioevents.com/sitemap.xml
```

The owner confirmed domain verification and successful sitemap submission during this launch. Those confirmations came from the owner; the agent did not have signed-in Search Console access.

Then inspect the homepage and the four service pages with **URL Inspection**. Run the live test, confirm Google can fetch the page and sees the intended canonical URL, and request indexing where available. Repeated requests do not guarantee faster indexing. Search Console's indexing reports, rather than a `site:` search alone, should be the main diagnostic.

### Service-page map

| Search intent | Landing page |
| --- | --- |
| Wedding coordinator / officiant in Topeka | https://www.finchandfolioevents.com/ |
| Wedding officiant / micro-wedding ceremony | https://www.finchandfolioevents.com/services/wedding-officiant-topeka |
| Day-of wedding coordination | https://www.finchandfolioevents.com/services/day-of-wedding-coordination-topeka |
| Wedding budget, checklist, vendor guidance | https://www.finchandfolioevents.com/services/wedding-planning-guidance-topeka |
| Local private-event coordination | https://www.finchandfolioevents.com/services/event-coordination-topeka |

These are topic targets, not measured search-volume or ranking claims. Comprehensive wedding planning and event design are not advertised as current wedding services.

## 2. Review the existing Google Business Profile

Do not create a duplicate profile as an SEO tactic. Sign in to the account that owns the existing profile and confirm its verification and access status.

- If it already uses Finch and Folio Events, update its website, telephone, service areas, service descriptions, and photos to match the site.
- If it still uses Love Bird Weddings, review Google's rebranding rules before changing it. A complete brand-name change may not meet Google's minor-rebranding criteria. Ask Business Profile support for the correct transition if needed; review preservation cannot be promised. Do not mark the old business closed or create another profile without resolving the correct process.
- Since the business travels to customers and does not serve them at an office, configure it as a service-area business and hide the public street address. Google can still require a real address privately for verification.
- Enter only the actual cities/areas served. Start with Topeka and Shawnee County. Use real supported locations for the rest of Northeast Kansas; do not add distant cities simply to rank there.
- Choose the most accurate available business category for the real services. Review available wedding-service/officiant categories in the interface. Do not add location or service keywords to the business name itself.
- Enter genuine customer-contact hours. Hours have not been supplied, so no 24/7 availability has been assumed.
- Add the current logo, an owner portrait, and real event photos with permission. Do not imply stock images document client events.
- Keep the website link on the preferred domain. An optional tracking link is `https://www.finchandfolioevents.com/?utm_source=google&utm_medium=organic&utm_campaign=business_profile`.
- Use the contact page for the inquiry/appointment link where the profile supports it.

### Ready-to-use business description

Finch and Folio Events provides wedding officiant services, day-of coordination, wedding planning guidance, and local event support in Topeka and Northeast Kansas. Vicky Finney helps couples prepare a ceremony, bring their wedding-day plans together, or start with a budget, checklist, and local vendor resources. Hourly support is also available for local private celebrations, community workshops, nonprofit fundraisers, and business events. Services are provided at clients' venues, with a free consultation before an agreement or retainer.

### Services to enter

| Service | Current price | Short description |
| --- | ---: | --- |
| The First Chapter | $150 | Budget, timeline, and vendor guidance for couples planning their own wedding. |
| The Short Story | $175 | Micro-wedding officiating with a standard script and minor personalizations. |
| The Heart of the Story | $450 | Custom officiant services with planning meetings and rehearsal support. |
| The Plot Comes Together | $750 | Day-of wedding coordination with preparation meetings and six event-day hours. |
| The Duology | $1,100 | Combined officiant and day-of coordination services. |
| Event Services | From $40/hour | Local private-event support with a three-hour minimum; scope and pricing discussed on inquiry. |

Keep prices current. Additional travel and add-ons may apply; the website contains the service conditions.

### Honest review request template

Thank you for trusting Finch and Folio Events with your celebration. If you'd like to share your experience, an honest Google review would help future clients understand what working with me is like: [paste the review link from your Business Profile]. Thank you, Vicky.

Use the profile's real review link. Ask clients fairly, without incentives, review gating, or asking only for positive reviews. The website's existing testimonials have not been turned into a fabricated star rating.

## 3. Bing and IndexNow

The initial submission of all 12 canonical URLs was accepted with HTTP 202 on November 5, 2026. This means receipt with key verification pending, not confirmed indexing. The public key file was verified reachable before submission.

Open https://www.bing.com/webmasters/ and add/verify the preferred site. Submit the same sitemap and inspect important URLs. If the interface offers import from your verified Search Console account, you can review that option.

The repository contains `.openai/indexnow.json`, a matching public key file, and `scripts/submit-indexnow.mjs`. The key is intentionally public. After publishing changed content:

```sh
node scripts/submit-indexnow.mjs
```

This checks the live sitemap/key and previews the URLs. To send the notification:

```sh
node scripts/submit-indexnow.mjs --submit
```

HTTP 200 means receipt; HTTP 202 means the notification was received and key verification is pending. Neither response guarantees indexing or ranking. Run after real content changes, not repeatedly as a ranking tactic. IndexNow serves participating engines; Google Search Console remains a separate step.

## 4. AI search visibility

Google says its ordinary search fundamentals also apply to AI Overviews and AI Mode; no special AI text file or special schema is required. The site supplies clear, server-rendered answers, current prices, service coverage, people/business identity, and internal links.

OpenAI documents OAI-SearchBot as the crawler for ChatGPT search. It is allowed in robots.txt. Training controls for GPTBot are separate from ChatGPT search access. If Cloudflare challenges or blocks verified search crawlers, review the relevant bot/firewall settings; do not disable the whole firewall. A successful request using a crawler user-agent from our testing environment does not prove every published crawler IP has access.

Google, Bing, ChatGPT, and other systems decide whether to show or cite a business. There is no supported method here to force an AI recommendation. An accurate existing Business Profile, consistent public information, useful pages, and real references from other sites support discoverability.

## 5. Earn local relevance and keep information current

- Ask venues and vendors you actually work with to update genuine partner listings to the new business name and preferred website. Do not fabricate partnerships or buy bulk links.
- Update existing real business listings and social profiles before creating duplicates. Check the phone, business name, and website in each.
- Publish real event stories with permission: what support was provided, the actual location, the planning challenge, and what was done. Include original photos where permitted. Do not invent couples, venues, outcomes, or reviews.
- Answer questions clients really ask. Useful next topics include choosing between the two officiant packages, preparing a coordination handoff, what to bring to a first consultation, and planning a local private event. Avoid publishing near-identical pages for dozens of cities.
- Update the source content date only when the affected content meaningfully changes. Review prices, service conditions, travel policy, phone, and inquiry delivery regularly.

## 6. Measure progress

After verification, use Search Console's Performance report for queries, pages, impressions, clicks, and click-through rate, and its Page indexing report for crawl/indexing issues. Review trends over time rather than promising a launch-day ranking. Check Bing Webmaster Tools similarly.

If analytics is desired, supply the real GA4 measurement ID before adding tracking. None has been invented or deployed. Successful inquiries, phone clicks, and email clicks can be measured after an appropriate analytics setup. Analytics installation is separate from getting indexed.

Keep the business's Google account secure and grant named collaborators the access they need rather than sharing a password. Domain verification tokens are public proof records, not account passwords.

## Official references

- [Google: AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)
- [Google: Organization structured data](https://developers.google.com/search/docs/appearance/structured-data/organization)
- [Google: verify ownership](https://support.google.com/webmasters/answer/9008080)
- [Google: submit a sitemap](https://support.google.com/webmasters/answer/7451001)
- [Google: service-area businesses](https://support.google.com/business/answer/9157481)
- [Google: business representation and rebranding](https://support.google.com/business/answer/3038177)
- [OpenAI: crawler controls](https://developers.openai.com/api/docs/bots)
- [IndexNow: protocol and response codes](https://www.indexnow.org/documentation)

## Remaining owner inputs

The owner has confirmed Search Console verification and sitemap submission. Remaining inputs/actions are the existing Google Business Profile link and current name, real customer-contact hours, any additional confirmed cities served, the old-domain Cloudflare redirect, Bing Webmaster verification, and any requested GA4 measurement ID. These inputs were not guessed.
