# Redirect the former Love Bird website

Live checks on November 5, 2026 found that both `lovebirdbyvfinney.com` and `www.lovebirdbyvfinney.com` still serve the former Love Bird website. The new website and its apex-to-www redirect work. Application redirect handling is already implemented, but live requests to the old domain still return the older website, so an edge redirect is needed in the old domain's Cloudflare zone.

The old domain's public nameservers are Cloudflare's `oswald.ns.cloudflare.com` and `ursula.ns.cloudflare.com`. The agent did not have a connected Cloudflare account/API tool and has not changed this zone.

## Exact rule to enter

1. Sign in to the Cloudflare account that controls **lovebirdbyvfinney.com** and select that domain. This is the old domain's zone, not `finchandfolioevents.com`.
2. Go to **Rules > Overview > Create rule > Redirect Rule**.
3. Name it **Love Bird to Finch and Folio**.
4. Choose **Custom filter expression** and enter:

```text
(http.host in {"lovebirdbyvfinney.com" "www.lovebirdbyvfinney.com"})
```

5. For the URL redirect, select **Dynamic** and use this expression:

```text
concat("https://www.finchandfolioevents.com", http.request.uri.path)
```

6. Set the status code to **301** and enable **Preserve query string**.
7. Deploy the rule. Put it before any existing rule that would redirect the same old hostnames somewhere else.

Single Redirects require the incoming old-domain DNS records to be proxied through Cloudflare. The old domain's observed public addresses are Cloudflare proxy addresses. This rule concerns web requests; do not replace or delete mail records. No changes to the new domain's working DNS are needed for this rule.

## Verify after deployment

These requests should return a 301 to the matching new URL:

| Old URL | Expected destination |
| --- | --- |
| https://lovebirdbyvfinney.com/ | https://www.finchandfolioevents.com/ |
| https://www.lovebirdbyvfinney.com/services | https://www.finchandfolioevents.com/services |
| https://www.lovebirdbyvfinney.com/contact?service=event-services | https://www.finchandfolioevents.com/contact?service=event-services |

Keep the old domain registered and the redirects active during the migration. Google Search Console's Change of Address tool may also apply to a permanent domain move once both properties are verified and the redirects are working; follow Google's requirements in that tool.

References: [Cloudflare: create a redirect rule](https://developers.cloudflare.com/rules/url-forwarding/single-redirects/create-dashboard/) and [Google: site moves with URL changes](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes).
