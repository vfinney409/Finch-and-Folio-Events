# Finch & Folio Events

Local development → GitHub main → Cloudflare Workers Builds.

The site uses HTML, CSS and vanilla JavaScript in web/. A Cloudflare Worker serves the bundled files and sends inquiries to Vicky by email through Resend. No database is required. No external site builder or separate web server is required.

## One-time setup for Vicky

Use the Cloudflare account that manages finchandfolioevents.com. Leave DNS unchanged until the Worker and form pass testing.

1. In [Cloudflare](https://dash.cloudflare.com), open Workers & Pages → Create application → GitHub. Authorize only **vfinney409/Finch-and-Folio-Events**. If the Worker already exists, open its Settings → Build → Connect.
2. Configure [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/) with these values.

| Setting | Value |
| --- | --- |
| Worker name | finch-and-folio-events |
| Production branch | main |
| Automatic production deployments | Enabled |
| Non-production branch builds | Disabled |
| Root directory | Repository root (default) |
| Build command | npm run build |
| Deploy command | npm run deploy |
| Build variable NODE_VERSION | 24 |

3. Click **Deploy**. Use the `workers.dev` address for your first test. The form won't confirm a send until you finish email setup. Leave the domain settings unchanged until the form passes.

## Enable inquiry emails before launch

1. In [Resend](https://resend.com/domains), verify a sending subdomain such as mail.finchandfolioevents.com using the DNS records Resend supplies. Preserve existing mailbox records. Create a sending-only API key restricted to that subdomain.
2. Open the Worker → Settings → Variables and Secrets. Add RESEND_API_KEY as a secret and MAIL_FROM as text, for example inquiries@mail.finchandfolioevents.com. Deploy the changes. These are runtime settings, separate from build variables.
3. Submit the inquiry form with victoria.finney91@gmail.com as the email address and fictional details. The verification email goes only to that fixed mailbox. Copy its delivery verification code.
4. Add MAIL_RECEIPT_CODE as a Worker secret, deploy again and submit a fresh inquiry using a different email address. Check Vicky’s inbox and confirm the reply address. Repeat verification if the key or sender changes.
5. The form confirms only when the email service accepts an inquiry. Check Vicky's inbox to confirm delivery. If a send fails, the form keeps the details and asks the visitor to retry or contact Vicky. The site does not store a copy.

## Connect the domain

1. Save a copy of the existing DNS records. Once testing passes, remove only conflicting web CNAME records for the exact hostnames being connected. Preserve mail and verification records.
2. Open the Worker → Settings → Domains & Routes → Add → Custom Domain. Add finchandfolioevents.com and www.finchandfolioevents.com separately. Cloudflare manages DNS and TLS for these domains. Do not create a manual CNAME to workers.dev.
3. Check both HTTPS addresses after certificates activate. Verify the inquiry form again. If either hostname is already attached to another project, confirm the old hosting assignment before disconnecting it.
4. After the next push to main, check the Worker’s Builds history for the matching GitHub commit and verify the change on the live domain. A failed build needs investigation before assuming the live site changed.

## Local development

Use Node.js 24 and Chrome. Run npm ci, then npm run dev. Restart after edits to rebuild embedded web assets. Run npm test for browser and simulated mail tests. Keep credentials and inquiry data out of Git. The old SQL migration files are kept for reference and do not run.
