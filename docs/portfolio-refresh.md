# Portfolio maintenance

The public site uses the design in `src/components/layout/portfolio.css` with the existing Archivo, JetBrains Mono and orange palette. Routes and project slugs stay stable. The first six entries on the homepage lead to the same case studies as the full Work page. The Work filter lives in the URL.

## Updating a project

1. Update the ordered case studies in `src/lib/projectSeedData.js`. A reviewed entry controls its slug so an older backend row cannot undo the change. Additional published Supabase slugs still appear in Work and search. No database migration is required.
2. Check each public link in a signed-out browser. Use a null URL for work without a verified destination. Link to the public event when the work shown is an event page.
3. Capture public pages, signed-out onboarding, or a demo workspace. Inspect the result for customer details, broken media, placeholders and error states. Keep private dashboards out of public builds.
4. Export WebP images to `public/shots`. Add the dimensions, path and small preview to `src/lib/shots.json` and an ordered list of captions to `src/lib/projectShots.js`. The first image is the landscape cover. The first iPhone image is also used in the card. Use a fresh filename for changed captures.
5. Run `npm test`, `npm run lint`, `npm run typecheck` and `npm run build`. The build emits the sitemap and per-project HTML metadata for link previews. Update the expected counts in the tests when the selection changes.

## Capture notes for December 2026

The web captures use the public destinations in the project data, with three exceptions.

- The studio homepage and booking page use the local Chook Shed Productions build.
- The XertOS console, schedule and TV views come from the product’s public demo images at www.xertos.io.
- The competition screen comes from the Signal Games link on the Aftermath V3 event stage.

The native screens were captured with Xcode 26.4.1, iOS 26.4 and an iPhone 17 Pro Max simulator. SubSecta uses the Stage, Event and Brand Studio editor fixtures. XertOS uses its fictional Northline Training fixture. CollaborAI uses demo Fleet, Inbox and Chats. The ticketing apps show onboarding and door-session setup. Dates, examples and amounts inside these screenshots are illustrative.

| Project | Source revision |
| --- | --- |
| SubSecta | e9992f8 |
| XertOS | 10a6f56 |
| CollaborAI | 2a0dc68 |
| canitick.it and caniscan.it | fcd1216 |

## Review

Check the home page and Work, About and Contact routes in desktop and narrow mobile views. Open all project cards, navigate the images by button, touch and keyboard, open the full-screen viewer and dismiss with Escape. Verify an invalid brief stays on the page. Use a test backend to exercise submission and mail delivery.
