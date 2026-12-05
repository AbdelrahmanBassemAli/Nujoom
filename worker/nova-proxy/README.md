# NOVA proxy (draft, not deployed, not wired into the site)

Cloudflare Worker + Workers AI. Tested with mocked AI and rate-limit bindings: `node test.mjs`.

- Endpoint: `POST /v1/chat/completions` (OpenAI-style reply), CORS only for the Pages origin.
- Server-side system prompt (client system messages are dropped), input blocklist, reply blocklist, optional Llama Guard (default: kids mode only).
- Limits: 8 KB body, 12 messages, 1500 chars each, 10 requests/min per IP (rate-limit binding), 450 max tokens.
- No storage, no logging of text, observability off.
- Deploy: `npx wrangler deploy` with a Cloudflare API token (Edit Workers template) and account ID.

## Wiring the site (not applied)
In `lab.js`, put a first entry in `ENDPOINTS`:
`{name:"nova",url:"https://nova-proxy.<account>.workers.dev/v1/chat/completions",body:{kids:kidMode()}}`
then update the consent text (consent.js) to name Cloudflare and the CSP `connect-src` in index.src.html. Decide whether ch.at and Pollinations stay as fallbacks (they would still receive text when the proxy is down or out of free allowance).
