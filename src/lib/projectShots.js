/**
 * Which screenshots belong to which project, in the order they should be shown.
 *
 * Every entry here was captured by booting the project's own repository locally
 * and driving a real browser over it at 1440x900, deviceScaleFactor 2 — not
 * scraped, not mocked, not drawn. The captions were written by looking at each
 * image, so they describe what is actually on screen rather than what the page is
 * called. Anything that rendered an empty state, a login wall or a spinner was
 * discarded rather than captioned around.
 *
 * aftermath-events is the one legacy entry: there is no repository for it in this
 * workspace, so its original capture is kept.
 *
 * caniscan has no entry at all, and that is deliberate — the site says so rather
 * than substituting an illustration.
 *
 * Keys are the filename stems in src/lib/shots.json (generated from the optimised
 * WebP set in public/shots). The first entry is the one used whenever a single
 * representative image is needed.
 */

/**
 * The captures for collaborai, boblet, xert-fitness and thalia-makeup are already
 * in public/shots, but they are not mapped here yet: those four projects are not in
 * the register until their entries land, and derive.test.mjs asserts that this map
 * never points at a project that does not exist.
 */
export const PROJECT_SHOTS = {
  'ticketing-os': [
    { name: 'ticketing-os-home', caption: 'Marketing landing page with the canitick.it wordmark, \'Manage events. Own your ops.\' headline and a dark product mockup showing the live door scanner, upcoming events list, set times and promoter codes.' },
    { name: 'ticketing-os-demoworkspace', caption: 'Sandbox Demo Workspace for \'Demo Organiser Co\' with three role scenarios, a seven-tab console (Dashboard, Buy Ticket, Tickets, Scan, Analytics, Payout, Setup), KPI tiles and a 7-step demo walkthrough panel.' },
    { name: 'ticketing-os-about', caption: 'About page explaining the platform\'s positioning for independent promoters, covering ticket sales, door scanning, promoter tracking and post-event settlement.' },
    { name: 'ticketing-os-demoworkspace-tab-purchase', caption: 'Sandbox \'Test Purchase Flow\' tab with General Admission $25, VIP $75 and Early Bird $15 ticket-type steppers, alongside a warning that no demo event has been seeded.' },
    { name: 'ticketing-os-contact', caption: 'Contact page with direct-contact cards (email, support ticket, Instagram) and a name/email/message send form.' },
  ],
  'msgains': [
    { name: 'msgains-equipmenthire', caption: 'DJ equipment hire catalogue with per-day pricing for CDJ2000NSX2/DJM900NSX, XDJ-RX3 and XDJ-XZ, plus a live quote summary sidebar and Send Hire Request action.' },
    { name: 'msgains-djhire', caption: 'DJ booking enquiry page listing genres (Hip Hop/RnB, Psytrance, DnB/Dubstep, Hardstyle, Hard Techno) above an hourly-rate hire-type selector and running booking summary.' },
    { name: 'msgains-home', caption: 'Dark neon landing hero — \'Transform Your Body & Soul\' with social links and Start Transformation / Watch My Story CTAs; remote-hosted brand images do not load in the sandbox.' },
    { name: 'msgains-personaltraining', caption: 'Personal training sales page with a four-card value grid (Real Coaching Not Just Content, Programs Built Around You, Ongoing Accountability, Flexible & Adaptive); the hero photo slot is a broken remote image.' },
    { name: 'msgains-mix-request', caption: 'Custom mix request form — premium one-time service priced from $200, with name/email fields and a preferred-genres multi-select.' },
    { name: 'msgains-aboutvideo', caption: '\'My Story\' page with headline and intro copy above a video panel that shows the app\'s own \'Video Coming Soon\' placeholder.' },
  ],
  'rugby-league-takeover': [
    { name: 'rugby-league-takeover-home', caption: 'Landing page hero: full-bleed dark layout with "THE ANNUAL VEGAS TAKEOVER" display type, tagline, and the full public nav (news, travel packages, events, merch shop, fan forum, gallery).' },
    { name: 'rugby-league-takeover-faq', caption: 'FAQ page with Travel/Events/Store/Community category tiles and an accordion of real questions such as "What is Rugby League Takeover Las Vegas?" and "How do I buy merchandise?".' },
    { name: 'rugby-league-takeover-terms', caption: 'Terms & Conditions page rendering full written policy copy (accounts and acceptable use, community content and moderation) under the site nav.' },
  ],
  'subsecta-arts': [
    { name: 'subsecta-arts-home', caption: 'SubSecta landing console: black grid UI with a \'MAKE NOISE. FIND YOUR PEOPLE.\' hero, a left channel-select rail (Pulse, Nights, Decks, Music) plus community index, and a \'Choose a signal\' network map on the right.' },
    { name: 'subsecta-arts-gallery', caption: 'Image Archive channel: inverted white hero block with archive counters (labelled previews, event folders), a \'Work from inside the network\' community gallery section with search, and a live-gallery outage notice at the fold.' },
    { name: 'subsecta-arts-music', caption: 'Music Network channel with \'PUT YOUR SOUND IN THE NETWORK\' hero, a locked Creator Console submit panel, and a five-tab catalogue bar (Free DLs, Spotlight, Releases, Mixes, Dubplates) above search.' },
    { name: 'subsecta-arts-opendecks', caption: 'Open Decks slot application form: event picker, preferred time, DJ name, contact, primary genre, SoundCloud/Instagram links and experience level fields, fully rendered.' },
  ],
  'aftermath-events': [
    { name: 'c8d9e62aa_image', caption: 'Event landing page' },
  ],
  'chookshed-studios': [
    { name: 'chookshed-studios-booking', caption: 'Book a Session page with a working July 2026 date picker, photo/film service toggles and a client details form ending in a Submit Booking Request button.' },
    { name: 'chookshed-studios-home', caption: 'Dark cinematic landing hero reading \'Visual storytelling built on raw fidelity.\' with full site nav, View Work / Start a Project CTAs and slide indicators; the hero photograph itself fails to load.' },
    { name: 'chookshed-studios-about', caption: 'About page with serif headline, studio positioning copy, a pull quote and a numbered three-column principles row; the studio photo is a broken image.' },
  ],
};

/** The single representative screenshot for a project, or null. */
export const heroShot = (slug) => PROJECT_SHOTS[slug]?.[0] ?? null;

/** Whether a project has real screenshots on file. */
export const hasShots = (slug) => (PROJECT_SHOTS[slug]?.length ?? 0) > 0;
