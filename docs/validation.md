# Validation record

## 26 December 2026: meditation, breathing and reading

Checked locally on Windows, against a production build. Nothing was deployed.

| Check | Result |
| --- | --- |
| Production build, lint, typecheck | Pass. |
| Automated suite | 93 of 93 pass, twice, each time from a cold start. |
| New pages | Twelve pages at six widths from 320 to 1920px: no sideways scrolling, no words on the gold border, every link on the site answers. Axe finds no WCAG 2.2 AA violations, with everything open and during a sitting. |
| The sitting | Runs its full 20 minutes on a simulated clock. The bell is set for the start and three strokes at the end. Nobody has listened to it yet. |
| Photographs that never loaded | Found and fixed. The Next.js 16.3.6 image optimizer shares the visitor's connection with its own file read, so a visitor leaving within about 40 ms left that size hanging for everyone until a restart: 47 of 72 sizes in a test. This explains the timeouts of 25 December. Sizes are now plain files; 80 of 80 survive the same test. |
| Photo weight on a phone | About 170 KB for the whole home page, 80 KB for meditation. |
| Scrolling | 60 frames a second on this laptop at phone and desktop size. No frame took longer than 33 ms. |

Not checked: a real phone, Safari, Firefox, and the bell on a locked or silent phone. No clinician has reviewed the health advice.

## 25 December 2026: the cloth redesign

Checked locally on Windows, against a production build. Nothing was deployed and no real email or WhatsApp message was sent.

| Check | Result |
| --- | --- |
| Production build, lint, typecheck | Pass. |
| Automated suite | 61 of 61 pass, twice in a row. An earlier run had one page load and one photo time out; it could not be reproduced. |
| Layout | Nine widths from 360 to 1920px: no sideways scrolling, no text on the gold border, every in-page link lands below the header. |
| Accessibility | Axe finds no WCAG 2.2 AA violations on the home page (1440 and 360px, everything open, errors showing) or on `/share` (360px). Axe cannot judge text over the live cloth, so that was measured from screenshots: at least 8.9:1. |
| Without motion, WebGL or JavaScript | Words, a still cloth and the WhatsApp link all remain. |
| Hours in India | Checked for seven time zones, including daylight saving and changes of day. |
| Start-up, first visit | Longest block on the page fell from 7.0 s to 0.3 s on this laptop; the cloth's own work is about 0.1 s at a time. |
| Photographs | About 120 KB on a computer and 150 KB on a phone. Every request answered within 0.7 s on an empty cache. |
| Scrolling | 60 frames a second on this laptop. With the processor slowed four times, the slowest 5% of frames took 33 ms. |

Not checked: a real phone, Safari, Firefox, real email delivery, and Lighthouse.

## 30 September 2026: the previous design

Validation performed locally on 30 September 2026. No deployment or live email was sent.

| Check | Result |
| --- | --- |
| Production Next.js build | Pass on Windows and Linux container. No Next.js build errors or warnings. |
| ESLint | Pass, zero errors/warnings. |
| Typecheck | Pass, including current route types and tests. |
| Automated suite | 36 passed against the final Linux production container (26.6s), as well as the Windows standalone server. |
| Responsive layout | 1920, 1440, 1280, 1024, 768, 430, 390, 375 and 360px checked; no horizontal overflow. |
| Accessibility | Axe WCAG checks pass on desktop/mobile with disclosures open and form errors visible; privacy and 404 also pass. Manual keyboard focus, navigation and reduced-motion checks included. |
| Mobile Lighthouse 13.5.0 | Performance 94, Accessibility 100, Best Practices 100, SEO 100. |
| Lighthouse metrics | First Contentful Paint: 0.8 s; Largest Contentful Paint: 2.9 s; Cumulative Layout Shift: 0; Total Blocking Time: 120 ms. No audit-run warnings. |
| Logo accessible name | Lighthouse mismatch found during review, fixed and verified. |
| Next client navigation | Home to privacy works without browser console errors. |
| Custom 404 | HTTP 404 with unique title and email recovery action. |
| Enquiry UI | Validation, pending state, success, retained inputs on failure, prefilled email fallback, same retry identity, no-JavaScript fallback checked. |
| Enquiry server | Controlled provider tests verify fixed Gmail recipient, reply-to, acceptance-only success, timeout/error handling path, configuration failure, honeypot, origin checks and byte limits. |
| CSP and headers | Per-request nonces verified; no browser CSP errors; framing, MIME and referrer headers verified. |
| Redirect and metadata | www-to-apex redirect preserves path/query; canonical, JSON-LD, OG/Twitter, sitemap, robots and icons checked. |
| Caddy | Configuration validated with Caddy 2 and formatted; no validation warnings. |
| Linux container | Builds, runs as nextjs, healthy, loopback port binding. Home/privacy/metadata/assets return 200. Unconfigured email returns 503 as intended. |

Reports/screenshots are in ignored artifacts/:
- lighthouse-mobile.report.html and lighthouse-mobile.report.json
- final-desktop.png and final-mobile.png
- qa-<width>-hero.png and qa-<width>-form.png

The old pinned-animation tests were replaced to match the current brief; originals are preserved in artifacts/legacy-tests. Provider success tests use a controlled fetch response and browser form tests use intercepted responses. They do not prove real inbox delivery.

## Boundaries and remaining launch work
- AWS latency, DNS propagation and public HTTPS issuance have not been tested; no AWS resources were accessed or changed.
- The EC2 Elastic IP has not been supplied. The DNS A record remains clearly marked in deployment.md.
- Resend needs a server API key and verified sender; Gmail receipt is unverified.
- Content/retention details still need owner review; see design-review.md.
- Local Lighthouse scores are laboratory measurements, not production guarantees. Windows passes scored 98 and 94 for Performance; the final report was run against the Linux container. All recorded runs met the requested targets.
- Container dependency installation reports an existing ESLint 9 end-of-support deprecation and npm's new install-script notice for unrs-resolver. Application build/lint/typecheck are warning-free. ESLint 10 was not forced: the installed Next React lint plugin's peer range currently ends at ESLint 9. A compatible toolchain update remains maintenance work, separate from the runtime image (which does not include lint tooling).
- This directory has no Git repository; no claim is made about remote commit state.
