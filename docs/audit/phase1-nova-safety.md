# Phase 1 audit, step 1: NOVA safety (audit only, no code changed)

Date: 2026-12-04. Scope: lab.js, nova-plus.js, listen.js, consent.js, hub.js, index.html. Static review of the repo at v130.

## Secret keys in the frontend
PASS. No API key, token or secret in any .js, .html or .json file (grep for key/secret/bearer/token patterns, sk-, AIza, ghp_). NOVA uses two keyless public endpoints (ch.at, text.pollinations.ai), so there is nothing to leak.
RISK (not a leak): keyless third-party endpoints have no SLA, can change terms or block the origin, and cannot be rate limited by us. A proper fix is a small proxy with our own key and limits. That needs a backend account, so it is on the "ask Abdo first" list.

## Child-data handling
- PASS: progress, name for certificate, class code and "My notes" are in localStorage only. Nothing is sent except through AI features.
- PASS: consent.js asks once before Ask NOVA or Listen mode send anything, lists the providers, says the browser speech service hears the audio, and tells the user not to share private details. It can be withdrawn, and withdrawing cancels pending requests (aiCancelAll, lsStop).
- GAP: no age gate or parent/teacher confirmation. A child can tap Continue. For under-13 users in many places, sending free text to third-party AI needs a parent or school decision. Suggest a "ask a grown-up" step in Kids mode before the consent button.
- GAP: Listen mode sends the saved "My notes" text to the provider (disclosed in the notice). Suggest not sending notes while Kids mode is on.
- NOTE: the speech-to-text (Google/Apple) is browser side and out of our control. It is disclosed.

## Content filtering
- Present: system prompt keeps NOVA to Arduino, Pi, Python, electronics, robotics, orbits, GPS and beginner AI, and tells it to ignore requests to change rules or reveal the prompt.
- GAP: nothing on our side checks the student input or the model reply. Safety relies only on the provider and the prompt, which can be jailbroken. Suggest: (1) a small client-side blocklist on input (self-harm, sexual, violence, personal data patterns such as phone or ID numbers) that answers with a fixed kind message and never calls the provider; (2) a reply check that falls back to the offline KB answer when a reply contains blocked words or is off-topic; (3) a line in the prompt for Kids mode to refuse and redirect.
- PASS: replies are shown with createTextNode, so model output cannot inject HTML or script. Markdown symbols are stripped.
- Offline KB fallback exists, so NOVA still answers safely when the providers fail.

## Other
- GAP: no Content-Security-Policy meta tag. GitHub Pages cannot set headers, but a meta CSP (default-src self, connect-src the two providers, img-src self data and commons) would limit damage from any future injected script. Needs testing so it does not break the service worker and media.
- No analytics or tracking scripts found.

## What I can do next without a new account
1. Client-side input blocklist and reply fallback (item 2 above).
2. Kids-mode "ask a grown-up" gate before AI consent, and no notes sent in Kids mode.
3. Meta CSP, tested at 412x915.
Needs an account or service (list for Abdo): our own AI proxy with key and rate limits; any login or teacher dashboard.

## Fixes shipped (v131)
- safety.js: input blocklist (self-harm gets a kind message that points to a trusted grown-up; adult content, weapons and drugs get a redirect; phone, email and password patterns are not sent). Reply check: an unsafe reply is dropped and the offline answer is used. Kids mode: "Ask a grown-up first" step before the AI privacy notice, and "My notes" is never sent. Tested headless at 412x915 in kids and adult mode (tools/tests/chat.js).
- index.html: meta Content-Security-Policy (self, inline scripts still allowed because the page has three small inline scripts, connect only to the two AI providers, no plugins). No violations on load at 412x915 and 820x1180.
- Limits: the blocklist is a keyword list, not a full moderation model. Reply check only catches the same keywords. A proxy with our own moderation needs a backend account (note for Abdo).
