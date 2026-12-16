# Finch & Folio Events

Local development → GitHub main → Cloudflare Workers Builds.

The site uses HTML, CSS and vanilla JavaScript in web/. A Cloudflare Worker serves the bundled files and saves inquiries in Cloudflare D1. Resend handles optional email notifications. No external site builder or separate web server is required.

## One-time setup for Vicky

Use the Cloudflare account that manages finchandfolioevents.com. Leave DNS unchanged until the Worker and form pass testing.

1. In [Cloudflare](https://dash.cloudflare.com), open Storage & databases → D1 SQL database. Create a new database named **finch-inquiries**. Copy its UUID. Keep this database for future deployments.
2. Open Workers & Pages → Create application → GitHub. Authorize access to **vfinney409/Finch-and-Folio-Events** and select that repository. Choose a Worker. If that Worker already exists, use its Settings → Build → Connect instead.
3. Configure [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/) with these values.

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
| Build variable D1_DATABASE_ID | Database UUID from step 1 |

4. Under advanced settings, make sure the build API token allows Worker deployment and D1 Edit in this account. Keep API credentials in Cloudflare. Save and Deploy. If build variables are unavailable during import, add them under Settings → Build → Build variables and secrets and retry the build. The deploy command applies pending schema migrations before uploading the Worker and binds the database as DB.
5. Open the workers.dev address from the deployment. Visit Meet Vicky and Services. Submit a fictional inquiry. In D1 → finch-inquiries → Console, run the following query to confirm it was saved.

~~~sql
SELECT received_at, names, notification_state FROM inquiries ORDER BY received_at DESC LIMIT 5;
~~~

## Enable inquiry emails before launch

1. In [Resend](https://resend.com/domains), verify a sending subdomain such as mail.finchandfolioevents.com using the DNS records Resend supplies. Preserve existing mailbox records. Create a sending-only API key restricted to that subdomain.
2. Open the Worker → Settings → Variables and Secrets. Add RESEND_API_KEY as a secret and MAIL_FROM as text, for example inquiries@mail.finchandfolioevents.com. Deploy the changes. These are runtime settings, separate from build variables.
3. Submit the inquiry form with victoria.finney91@gmail.com as the email address and fictional details. The verification email goes only to that fixed mailbox. Copy its delivery verification code.
4. Add MAIL_RECEIPT_CODE as a Worker secret, deploy again and submit a fresh inquiry using a different email address. Check Vicky’s inbox and confirm the reply address. Repeat verification if the key or sender changes.
5. D1 saves inquiries even when notifications are off. Earlier entries are not automatically emailed. Review the database for missed messages. An accepted status means the email provider accepted the message.

## Connect the domain

1. Save a copy of the existing DNS records. Once testing passes, remove only conflicting web CNAME records for the exact hostnames being connected. Preserve mail and verification records.
2. Open the Worker → Settings → Domains & Routes → Add → Custom Domain. Add finchandfolioevents.com and www.finchandfolioevents.com separately. Cloudflare manages DNS and TLS for these domains. Do not create a manual CNAME to workers.dev.
3. Check both HTTPS addresses after certificates activate. Verify the inquiry form again. If either hostname is already attached to another project, confirm the old hosting assignment before disconnecting it.
4. After the next push to main, check the Worker’s Builds history for the matching GitHub commit and verify the change on the live domain. A failed build needs investigation before assuming the live site changed.

## Local development

Use Node.js 24 and Chrome. Run npm ci, then npm run dev. Restart after edits to rebuild embedded web assets. Local D1 is separate from production. Run npm test for browser and simulated mail tests. Keep credentials and inquiry data out of Git. The production deploy command targets a remote database and belongs in Workers Builds.
