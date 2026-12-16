# Finch & Folio Events

Source for [With Vicky](https://finch-folio-review-k7m4.scott-marquis.chatgpt.site), based on Sites commit 26d0a1a1011396a21e214e2697ccfbef58bf2100.

Use Node 24 and Chrome. Run `npm install`, then `npm test` to build and run local inquiry and browser tests. Run `npm run build` to generate the Worker at `dist/server/index.js`.

Edit page copy in `web/site.js`. The Worker embeds the web assets at build time. Rebuild after changes.

Hosting requires a D1 database bound as `DB` with the migrations in `drizzle/` applied in order. Configure mail secrets through the hosting provider and verify test delivery before enabling notifications. Never commit credentials or inbox data.

GitHub stores the source. Confirm the deployment integration and database binding before relying on inquiries from a separate Cloudflare deployment.

Previous site preserved on `codex/backup-before-with-vicky`.
