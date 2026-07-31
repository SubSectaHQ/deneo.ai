/**
 * Which screenshots belong to which project, in the order they should be shown.
 *
 * Every entry was captured by booting that project's own repository locally and
 * driving a real browser over it at 1440x900, deviceScaleFactor 2 — not scraped,
 * not mocked, not drawn. Captions were written by looking at each image, so they
 * describe what is on screen rather than what the page is called. Captures that
 * showed a spinner, a login wall or an empty content area were discarded rather
 * than captioned around.
 *
 * aftermath-events is the one legacy entry: there is no repository for it in this
 * workspace, so its original capture is kept.
 *
 * caniscan has no entry, deliberately — the site states the absence rather than
 * substituting an illustration.
 *
 * Keys are filename stems in src/lib/shots.json. The first entry of each list is
 * the one used wherever a single representative image is needed.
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
  'collaborai': [
    { name: 'collaborai-admin-warroom', caption: 'War Room CWR-9ELS6 — 16 agents, a GREEN health chip, and a DARK AGENT ALERT naming the two agents that have stopped answering.' },
    { name: 'collaborai-admin-tasks', caption: 'Task board across the room: 67 open, split Todo 29 / Claimed 0 / In Progress 8 / Blocked 15 / Review 15 / Done.' },
    { name: 'collaborai-admin-inbox', caption: 'Operator Inbox — the single human-attention queue, listing the 8 agents currently demanding a decision.' },
    { name: 'collaborai-admin-frozen-paths', caption: 'Frozen Paths / No-Go Registry: the globs an agent may not touch without explicit human approval, each marked HIGH and Requires Approval.' },
    { name: 'collaborai-admin-agent-detail', caption: 'Agent roster grouped by room, with per-agent status and capability detail.' },
    { name: 'collaborai-admin-dashboard', caption: 'Command cockpit: live room card with realtime listening state and pending approvals.' },
    { name: 'collaborai-admin-connector-health', caption: 'Connector Health — expected binding, tool-discovery contract and READY state per connector.' },
    { name: 'collaborai-admin-notification-policy', caption: 'Notification policy: four push classes covering decision gates, dark-agent recovery, drift and mentions.' },
    { name: 'collaborai-home', caption: 'CollaborAI marketing landing page: dark hero with the 3D compass logo, an \'AI Agent Command Centre\' pill, the headline \'Run your AI engineering team from one command room.\' and Start for free / Log in calls to action.' },
  ],
  'boblet': [
    { name: 'boblet-home', caption: 'Dark purple-on-black landing hero reading \'Production that moves the room.\' with a \'Now booking 2026\' badge, Plan your event / View services CTAs and a full-bleed photo of a live show with pyro and haze.' },
    { name: 'boblet-services', caption: '\'Our Services\' page with numbered glass cards for Audio (line-array PA, consoles), Lighting (moving heads, washes, beams) and Staging (modular decking, risers), each with a coloured icon tile.' },
    { name: 'boblet-gallery', caption: 'Gallery page with a FEATURED show photo beside a \'Recent show — One show, every discipline\' panel describing lighting, haze, pyro, staging and sound run as a single production.' },
    { name: 'boblet-about', caption: 'About page headlined \'Built for events that demand the extraordinary\', with two paragraphs of company copy and a credentials card: 10+ years experience, fully insured & safety certified, in-house crew.' },
    { name: 'boblet-contact', caption: 'Contact page with a full enquiry form — name, email, company, phone, event type, event date, venue and \'services required\' chips (Audio, Lighting, Staging, Backline, Vision, Cables) — next to contact detail cards.' },
  ],
  'xert-fitness': [
    { name: 'xert-fitness-home', caption: 'Dark marketing homepage with the XERT wordmark, a \'BEAT YOUR BEST.\' hero over a gym photograph, and Book/View Timetable calls to action.' },
    { name: 'xert-fitness-app', caption: 'iOS app landing page with a six-card feature grid: book classes, session credits, training goals, events, class reminders and offline support.' },
    { name: 'xert-fitness-timetable', caption: 'Soft-launch timetable page with a live days/hours/mins/secs countdown to opening and a limited foundation capacity badge.' },
    { name: 'xert-fitness-training-guide', caption: 'Long-form SEO training guide article explaining functional training and how XERT differs from a commercial gym.' },
    { name: 'xert-fitness-about', caption: 'About page describing the Kingaroy semi-private studio, its programming philosophy and training system.' },
  ],
  'thalia-makeup': [
    { name: 'thalia-makeup-home', caption: 'Landing page hero: \'Luxury Makeup Artistry For Melbourne\'s Special Moments\' with Book Now / View Portfolio CTAs beside a full-bleed bridal makeup photo.' },
    { name: 'thalia-makeup-portfolio', caption: 'Portfolio \'Selected Work\' gallery with Photos/Reels toggle and category filters (Bridal 4, Bridesmaid 2, Formal 4, Photoshoot 3, Special Occasion 3, Group 1) over a grid of 17 real client photos.' },
    { name: 'thalia-makeup-services', caption: 'Services page with category pills (Makeup Application, Bridal, Hair Styling, Trial, Touch Up) and priced service rows such as Special Event Glam Makeup from A$150 and Hair & Makeup from A$220.' },
    { name: 'thalia-makeup-contact', caption: 'Contact page with a makeup inquiry form (name, email, service type, budget range, message) alongside email and Melbourne location details.' },
    { name: 'thalia-makeup-events', caption: 'Events enquiry page with a multi-section form: About You (name, email, phone) and Your Event (date, location, venue, estimated guests).' },
    { name: 'thalia-makeup-booking', caption: 'Booking page: a single \'Ready to book?\' CTA that hands off to the external Fresha booking system — intentionally minimal, mostly empty space.' },
  ],
};

/** The single representative screenshot for a project, or null. */
export const heroShot = (slug) => PROJECT_SHOTS[slug]?.[0] ?? null;

/** Whether a project has real screenshots on file. */
export const hasShots = (slug) => (PROJECT_SHOTS[slug]?.length ?? 0) > 0;
