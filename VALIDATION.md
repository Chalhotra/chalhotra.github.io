# Verification record

Validated locally on 27 November 2026. Nothing was deployed or pushed.

- `npm run build`: passed; Next.js 15.5.4 compiled and statically exported all requested routes.
- `node scripts/check-export.mjs`: passed across 13 HTML files (including both static 404 variants), checking 322 internal URL/asset references, page metadata, unique titles, sitemap entries, unpublished starter articles, and the original resume’s SHA-256 digest.
- `git diff --check`: passed.
- Browser QA: Chromium with Playwright, installed separately under `/tmp`, without modifying application dependencies.
- 36 route/viewport combinations: all 12 content/404 routes at 320, 768, and 1280 CSS pixels. No horizontal overflow, missing images, or unavailable local fonts.
- Axe WCAG A/AA scans: homepage, projects, research, about, StudyPortal, and ray tracer in dark mode; research in light mode. No violations after correcting inline prose-link styling. Automated scans do not replace a complete manual accessibility audit.
- Theme: dark default even with a light operating-system preference; switching, persistence after reload/navigation, and operation with browser storage blocked all passed.
- Keyboard skip link and focus transfer: passed. Reduced-motion transition override: passed.
- Browser JavaScript errors and failed HTTP requests: none in the complete check.
- Resume: HTTP delivery passed, original bytes preserved. No separate email link was added.
- Production preview smoke test: `npm start` served the build; client navigation through projects and research passed; unknown paths returned the custom page with HTTP 404; PDF HEAD responses and font MIME types were correct.
- Desktop dark homepage, mobile dark homepage (375px), and light research screenshots were visually reviewed. QA images are in `/tmp/portfolio-desktop-dark.png`, `/tmp/portfolio-mobile-dark.png`, and `/tmp/portfolio-research-light.png`.

The original repository had no standalone linter, TypeScript configuration, or test suite. Next’s build checks and the new static-export integrity check were used; no standalone lint/type/test command is claimed.
