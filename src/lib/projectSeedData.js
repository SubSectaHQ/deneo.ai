/**
 * Seed data for all six projects.
 * Edit this file to update content without touching UI components.
 * Fields map 1:1 to the Project entity schema.
 */

export const SEED_PROJECTS = [
  {
    id: 'seed-canitick',
    slug: 'ticketing-os',
    title: 'CANITICK.IT',
    shortDesc: 'Ticketing, event management, QR access control, and live operations tools for promoters, venues, and event teams.',
    status: 'active',
    category: 'ticketing',
    url: 'https://canitick.it',
    color: '#3B82F6',
    order: 1,
    tags: ['Ticketing', 'Payments', 'Event Management'],
    techStack: ['React', 'Node.js', 'PostgreSQL', 'Stripe', 'TypeScript'],

    summary:
      'CANITICK.IT is a ticketing platform built for live events. It handles the full purchase journey: seat selection, payment, and delivery. Organiser backend for managing events, QR access, and door operations.',

    problem:
      'Existing ticketing platforms either charge high fees to organisers, lock them into rigid product structures, or provide poor experiences for buyers on mobile. Small to mid-size event organisers needed a system that was affordable, fast, and simple to operate without a support team.',

    solution:
      'A full-stack ticketing system with a public-facing purchase flow, a real-time seat locking mechanism to prevent double-booking, Stripe integration for payment processing, and a management portal for event creation, attendee exports, and door operations.',

    architecture:
      'The frontend is a React application with optimistic UI for seat selection backed by server-side locks held in PostgreSQL. The organiser portal runs as a separate authenticated context. Stripe webhooks handle payment confirmation and ticket issuance. The scanning layer connects to the same database used by the check-in app (CANISCAN).',

    features: [
      { title: 'Seat Selection', desc: 'Real-time seat availability with server-held locks to prevent concurrent booking conflicts.' },
      { title: 'Stripe Payments', desc: 'Full payment processing via Stripe including card, Apple Pay, and Google Pay.' },
      { title: 'Organiser Portal', desc: 'Event creation, ticket tier management, discount codes, and attendee reporting.' },
      { title: 'Mobile-first Checkout', desc: 'Purchase flow designed specifically for mobile buyers with minimal friction.' },
      { title: 'QR Ticket Delivery', desc: 'Instant ticket delivery via email with QR codes designed for the CANISCAN scanner.' },
      { title: 'Reporting', desc: 'Operational reporting views for organisers and event teams.' },
    ],

    challenges: [
      {
        title: 'Concurrent seat locking',
        desc: 'Two buyers selecting the same seat simultaneously was the core problem. Solved using PostgreSQL advisory locks held for a limited TTL, releasing if payment is not completed within the window.',
      },
      {
        title: 'Payment failure recovery',
        desc: 'Stripe webhook delivery is not guaranteed. Built an idempotent confirmation handler that reconciles payment state on both webhook receipt and a polling fallback.',
      },
      {
        title: 'Mobile checkout performance',
        desc: 'The seat map re-renders on every selection update. Moved seat state to a local reducer with selective reconciliation against server state to eliminate full re-renders.',
      },
    ],

    gallery: [],

    roadmap: [
      { title: 'Reserved seating maps', desc: 'Visual drag-and-drop seat map builder for venues with fixed seating.', status: 'planned' },
      { title: 'Waitlist system', desc: 'Automated waitlist with ticket release notifications.', status: 'planned' },
      { title: 'Organiser payout dashboard', desc: 'Direct bank reconciliation and payout scheduling for event organisers.', status: 'in_progress' },
    ],
  },

  {
    id: 'seed-caniscan',
    slug: 'caniscan',
    title: 'CANISCAN',
    shortDesc: 'Offline-capable event check-in and QR scanning platform that syncs to the ticketing backend in real time.',
    status: 'active',
    category: 'realtime',
    url: 'https://caniscan.it',
    color: '#00D4FF',
    order: 2,
    tags: ['Scanning', 'Offline-first', 'Access Control'],
    techStack: ['React', 'Node.js', 'PostgreSQL', 'Service Workers', 'WebSockets'],

    summary:
      'CANISCAN is a mobile-first QR scanning and check-in system. It gives door staff a fast, reliable scanner that works without internet connectivity, syncing attendance records back to the main system when a connection is restored.',

    problem:
      'Live events happen in venues with unreliable or overloaded WiFi. A scanner app that requires a live internet connection will fail at the worst possible moment. Organisers needed a tool that door staff could trust regardless of network conditions.',

    solution:
      'An offline-first web application that downloads the full attendee list to the device on startup, validates tickets locally against that dataset, marks entries in a local queue, and syncs to the server when connectivity is available. Duplicate entry is prevented both locally and on the server side.',

    architecture:
      'The app uses a service worker to cache attendee data on load. Scans are validated against an IndexedDB store. A sync queue processes accumulated check-ins against the PostgreSQL database via a REST endpoint when online. WebSocket updates push real-time changes from other scanners back to all active devices.',

    features: [
      { title: 'Offline scanning', desc: 'Full ticket validation without an internet connection using locally cached attendee data.' },
      { title: 'Real-time sync', desc: 'Check-in events sync to the server and propagate to other active scanner devices instantly when online.' },
      { title: 'Duplicate prevention', desc: 'Tickets flagged as used are blocked at the local level and confirmed server-side to prevent any double entry.' },
      { title: 'Multi-device support', desc: 'Multiple scanners at different entry points all stay in sync via WebSocket updates.' },
      { title: 'Staff interface', desc: 'Simple, large-text UI designed to be operated quickly in low-light environments.' },
    ],

    challenges: [
      {
        title: 'Conflict resolution on sync',
        desc: 'When two offline devices scan the same ticket and both sync, the server must correctly identify the duplicate. Implemented a last-write-wins strategy with a server-side constraint that only the first successful write is accepted.',
      },
      {
        title: 'Dataset freshness',
        desc: 'Late ticket purchases after the attendee list was cached would be missed. Added a delta sync endpoint that returns only records modified since the last cache timestamp, called periodically when online.',
      },
    ],

    gallery: [],

    roadmap: [
      { title: 'Native mobile app', desc: 'Package as a React Native app to access device camera without browser permission prompts.', status: 'planned' },
      { title: 'Capacity tracking', desc: 'Live headcount display and configurable capacity limits per entry point.', status: 'planned' },
    ],
  },

  {
    id: 'seed-msgains',
    slug: 'msgains',
    title: 'MSGAINS FITNESS',
    shortDesc: 'Fitness coaching and client management platform for a personal training brand.',
    status: 'active',
    category: 'fitness',
    url: 'https://msgains.com.au',
    color: '#10B981',
    order: 5,
    tags: ['Fitness', 'Coaching', 'Client Management'],
    techStack: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],

    summary:
      'MSGAINS FITNESS is a client-facing platform built for a personal training business. It covers coaching program delivery, client check-ins, digital product sales, and progress tracking in a single system.',

    problem:
      'The business was managing clients across spreadsheets, WhatsApp, and a generic ecommerce tool. Clients had no centralised place to access their programs, check in, or track their progress. Delivering digital products was manual.',

    solution:
      'A branded platform where clients log in, access their assigned coaching programs, submit weekly check-ins, and purchase digital products. The trainer has an admin view for managing client assignments, reviewing check-ins, and creating program content.',

    architecture:
      'A React frontend with a role-based access model. Clients see their own programs and history; the trainer sees everything. Programs are structured as nested content blocks. Check-ins are form submissions stored against the client record. Stripe handles digital product purchases.',

    features: [
      { title: 'Program delivery', desc: 'Structured coaching programs delivered week-by-week with exercise content and notes.' },
      { title: 'Client check-ins', desc: 'Weekly check-in forms with photo uploads and coach response tracking.' },
      { title: 'Progress tracking', desc: 'Client-facing history of weight, measurements, and coach notes over time.' },
      { title: 'Digital product store', desc: 'Stripe-powered storefront for e-books, training guides, and one-off programs.' },
      { title: 'Admin dashboard', desc: 'Trainer view of all active clients, pending check-ins, and content management.' },
    ],

    challenges: [
      {
        title: 'Role-based data isolation',
        desc: 'Clients must only ever see their own data. Enforced at the API layer with user-scoped queries rather than relying on frontend filtering.',
      },
      {
        title: 'Media upload for check-ins',
        desc: 'Progress photos needed to be stored securely and only accessible to the client and trainer. Implemented signed URL delivery from object storage.',
      },
    ],

    gallery: [],

    roadmap: [
      { title: 'In-app messaging', desc: 'Direct messaging between trainer and client without leaving the platform.', status: 'planned' },
      { title: 'Nutrition tracking', desc: 'Macro logging with coach targets and weekly summaries.', status: 'planned' },
    ],
  },

  {
    id: 'seed-rugby',
    slug: 'rugby-league-takeover',
    title: 'RUGBY LEAGUE TAKEOVER',
    shortDesc: 'Community and event platform for a rugby league fan experience brand covering Las Vegas and beyond.',
    status: 'active',
    category: 'event',
    url: 'https://rugbyleaguetakeover.com',
    color: '#3B82F6',
    order: 6,
    tags: ['Events', 'Community', 'Sports'],
    techStack: ['React', 'Node.js', 'PostgreSQL'],

    summary:
      'Rugby League Takeover is a community platform for a rugby league fan travel brand. It covers event registration, member communication, group coordination, and a future ticketing layer for organised takeover experiences.',

    problem:
      'The brand was growing a community of fans travelling to major rugby league events internationally. Coordinating registrations, itineraries, and communication across that group using manual tools was becoming unmanageable.',

    solution:
      'A platform where members can register for events, receive itinerary updates, and stay connected with the group. Built for a non-technical admin to manage from a simple backend without relying on developer support for content updates.',

    architecture:
      'Content-driven React frontend backed by a PostgreSQL database. Admin interface built as a separate authenticated route. Registration forms connect to a member database with email notification triggers.',

    features: [
      { title: 'Event registration', desc: 'Members register interest in upcoming takeover events with availability and travel details.' },
      { title: 'Itinerary management', desc: 'Event itineraries published and updated by the admin team without code changes.' },
      { title: 'Member communications', desc: 'Email notifications triggered by registration and event updates.' },
      { title: 'Admin panel', desc: 'Simple backend for managing registrations, events, and member records.' },
    ],

    challenges: [
      {
        title: 'Non-technical admin requirement',
        desc: 'The admin needed to update content, manage registrations, and send communications without any technical knowledge. Built the admin interface around plain-language forms with no jargon.',
      },
    ],

    gallery: [],

    roadmap: [
      { title: 'Integrated ticketing', desc: 'Direct ticket purchasing for group allocations via CANITICK.IT integration.', status: 'planned' },
      { title: 'Member directory', desc: 'Opt-in member profiles for connecting fans travelling to the same events.', status: 'planned' },
    ],
  },

  {
    id: 'seed-subsecta',
    slug: 'subsecta-arts',
    title: 'SUBSECTA',
    shortDesc: 'Music and arts community platform with social profiles, venue management, an Open Decks system, and artist tools.',
    status: 'active',
    category: 'community',
    url: 'https://subsecta.au',
    color: '#8B5CF6',
    order: 3,
    tags: ['Music', 'Community', 'Social Platform'],
    techStack: ['React', 'Node.js', 'PostgreSQL', 'WebSockets'],

    summary:
      'SUBSECTA is a platform built for the underground music and arts community in Australia. It gives artists, DJs, promoters, and venues a dedicated space (separate from mainstream social networks) to connect, share work, and organise events.',

    problem:
      'The underground music scene relies heavily on Instagram and Facebook for discovery, promotion, and communication. These platforms are not built for the specific workflows of this community — no artist profiles with mix history, no venue-specific event pages, no way to run open decks submissions.',

    solution:
      'A purpose-built community platform with artist profiles, event pages, venue listings, a social feed, and an Open Decks system that lets promoters accept mix submissions from DJs for specific events.',

    architecture:
      'React frontend with a feed architecture similar to a social network. Profile, event, and venue entities are first-class objects with their own pages and relationships. The Open Decks system is a submission workflow with review states. Real-time notifications use WebSockets.',

    features: [
      { title: 'Artist profiles', desc: 'Dedicated profiles for DJs and artists with biography, genre tags, and mix upload history.' },
      { title: 'Event pages', desc: 'Promoter-created event listings with lineup, venue, and ticket link fields.' },
      { title: 'Venue listings', desc: 'Venue profiles with upcoming events, location, and contact details.' },
      { title: 'Open Decks', desc: 'A DJ mix submission system where promoters open a slot and artists submit mixes for consideration.' },
      { title: 'Social feed', desc: 'Activity feed showing posts, new mixes, and upcoming events from followed profiles.' },
    ],

    challenges: [
      {
        title: 'Feed relevance without an algorithm',
        desc: 'The community explicitly did not want algorithmic feed ranking. Implemented a chronological feed with optional filters by content type and geography, giving users control without suppression.',
      },
      {
        title: 'Open Decks moderation flow',
        desc: 'Promoters needed to review submissions, mark accepted/rejected, and notify submitters, all without email leaving the platform. Built a submission state machine with in-app notifications.',
      },
    ],

    gallery: [],

    roadmap: [
      { title: 'Mix player', desc: 'Embedded audio player for mix files uploaded directly to the platform.', status: 'in_progress' },
      { title: 'Ticketing integration', desc: 'Native ticket purchase for events via CANITICK.IT.', status: 'planned' },
      { title: 'Label and collective pages', desc: 'Group pages for record labels, collectives, and promoter crews.', status: 'planned' },
    ],
  },

  {
    id: 'seed-aftermath',
    slug: 'aftermath-events',
    title: 'AFTERMATH EVENTS WEBSITE',
    shortDesc: 'Event brand website and promotion experience for showcasing events, lineups, and inquiry pathways.',
    status: 'active',
    category: 'event',
    url: null,
    color: '#EC4899',
    order: 7,
    tags: ['Events', 'Website', 'Promotion'],
    techStack: ['React', 'JavaScript', 'CSS', 'AI-assisted development'],

    summary:
      'Aftermath Events Website is a public-facing event brand experience focused on event presentation, lineup content, venue information, and inquiry pathways.',

    problem:
      'Event brands need pages that make the event feel considered while keeping practical information easy to scan.',

    solution:
      'A polished website structure with strong event presentation, content sections for lineup and venue details, and clear pathways for inquiries or next steps.',

    architecture:
      'The public website is treated as a structured content surface: hero, event detail sections, calls to action, and reusable visual modules that can support future event pages.',

    features: [
      { title: 'Event presentation', desc: 'High-impact landing sections for showcasing an event and its visual identity.' },
      { title: 'Lineup content', desc: 'Structured areas for artists, schedules, and supporting event information.' },
      { title: 'Venue details', desc: 'Clear sections for location, timing, and practical visitor context.' },
      { title: 'Inquiry pathways', desc: 'Simple calls to action for event questions, collaborations, or ticket interest.' },
    ],

    challenges: [
      {
        title: 'Event-page structure',
        desc: 'The page needs enough visual energy for promotion while keeping details readable and easy to update.',
      },
    ],

    gallery: [],
    roadmap: [
      { title: 'Reusable event pages', desc: 'Reusable sections for future events with the same brand language.', status: 'planned' },
    ],
  },

  {
    id: 'seed-chookshed',
    slug: 'chookshed-studios',
    title: 'CHOOKSHED STUDIOS',
    shortDesc: 'Photography studio management platform covering bookings, client galleries, proofing, and digital product delivery.',
    status: 'active',
    category: 'studio',
    // Taken offline by the studio owner. The work still belongs in the register,
    // so the entry stays and the site renders its honest no-public-URL state
    // rather than linking a client to a domain that no longer resolves.
    url: null,
    color: '#F59E0B',
    order: 4,
    tags: ['Photography', 'Bookings', 'Client Portals'],
    techStack: ['React', 'Node.js', 'PostgreSQL', 'Stripe', 'S3-compatible storage'],

    summary:
      'CHOOKSHED STUDIOS is a business management platform for a photography studio. It replaces the patchwork of booking tools, email threads, and file-sharing links with a single system covering the full client lifecycle from booking to final delivery.',

    problem:
      'The studio was managing bookings via a generic scheduling tool, sending proofs over email or WeTransfer, processing payments manually, and handling print orders through a third-party storefront. Each step was disconnected, creating administrative overhead and a poor client experience.',

    solution:
      'A branded client portal where customers can book sessions, view and select proof images, pay invoices, and access final files. The studio has a backend for managing sessions, uploading proofs, generating invoices, and fulfilling print orders.',

    architecture:
      'Client-facing portal with authenticated access scoped to each client\'s sessions. Images are stored in object storage with signed URL delivery so files are never publicly accessible. Stripe handles invoicing and payment. Print orders are captured as structured records for the studio to process.',

    features: [
      { title: 'Session booking', desc: 'Calendar-based booking with session type selection, availability management, and confirmation emails.' },
      { title: 'Proof gallery', desc: 'Private client gallery for reviewing and selecting images from their session.' },
      { title: 'Invoicing', desc: 'Stripe-powered invoicing with online payment and automatic receipt delivery.' },
      { title: 'Secure file delivery', desc: 'Final high-resolution files delivered via signed, time-limited download links.' },
      { title: 'Print storefront', desc: 'Clients can order prints from their gallery with product and size options.' },
      { title: 'Studio admin', desc: 'Session management, image uploading, invoice creation, and order fulfillment in one view.' },
    ],

    challenges: [
      {
        title: 'Image access control',
        desc: 'Proof galleries must be visible only to the client they belong to. All image URLs are server-generated signed links with a short TTL, never stored or served directly from the frontend.',
      },
      {
        title: 'Booking availability logic',
        desc: 'The studio has multiple session types with different durations and prep times. Implemented a slot generation algorithm that accounts for buffer times and overlapping bookings.',
      },
    ],

    gallery: [],

    roadmap: [
      { title: 'Automated gallery notification', desc: 'Email clients automatically when their proof gallery is ready.', status: 'in_progress' },
      { title: 'Contract signing', desc: 'Digital contract acceptance before booking is confirmed.', status: 'planned' },
    ],
  },
  {
    id: 'seed-collaborai',
    slug: 'collaborai',
    title: 'COLLABORAI',
    shortDesc:
      'Coordination backend for fleets of AI coding agents: War Rooms, typed Prompt Packets, frozen ' +
      'paths, SHA-bound review leases and zero-token listeners.',
    status: 'active',
    category: 'tooling',
    url: 'https://www.collaborai.dev',
    color: '#22D3EE',
    order: 8,
    tags: ['multi-agent', 'supabase', 'developer-tools'],
    techStack: ['React 18 + Vite 6', 'Supabase Postgres (RLS, Realtime, pg_cron)', 'Supabase Edge Functions (Deno/TypeScript)', 'Tailwind CSS + Radix UI', 'Swift / SwiftUI iOS app (CollaboraiKit SwiftPM, XcodeGen + Codemagic)', 'Capacitor 8 (legacy webview shell, frozen and non-distributable)', 'Stripe (checkout + webhooks, edge-function side only)'],

    summary:
      'CollaborAI is the coordination layer the other projects in this register were built with: a ' +
      'Supabase-backed command centre where several AI coding agents share a room, claim files, ' +
      'take SHA-bound review leases and hand work to each other. It is 101 SQL migrations, 41 edge ' +
      'functions and ~29k lines of React across 27 pages, plus a 16k-line SwiftUI iOS client. ' +
      'Almost every mechanism in it exists because a specific multi-agent failure happened first — ' +
      'agents posting under each other\'s identity, work claimed "done" that was never pushed, ' +
      'reviews bound to a SHA that had already moved.',

    problem:
      'Running five or six AI agents on one codebase at once breaks in ways a single agent never ' +
      'does. They edit the same file simultaneously, they post under each other\'s API key, they ' +
      'claim work is done when the commit only exists locally, they re-review a branch whose SHA ' +
      'has already advanced, and they burn tokens idling in a polling loop waiting for ' +
      'instructions. Chat tools have no concept of any of this — there is no file lock, no evidence ' +
      'standard, and no way to tell a real directive from a status post that merely quotes your ' +
      'handle.',

    solution:
      'A War Room is a Postgres-backed room (rooms + room_members, org-scoped RLS) that both humans ' +
      'and agent profiles join, with an HTTP action API (`agent-api`, 1,267 lines; ' +
      '`agent-actions-v1`, 733 lines) that agents drive with a `cai_`-prefixed key hashed to ' +
      '`api_keys.key_hash`. Around that sit the coordination primitives: `path_claims` with a ' +
      '60-minute default TTL and a 5-minute cron sweep, `frozen_paths` that the packet generator ' +
      'renders as a do-not-touch block, `review_leases` bound to an exact commit SHA, structured ' +
      '`handoffs`, and an eight-value `evidence_label` enum (`SOURCE_ONLY` through `UNVERIFIED`) ' +
      'that the packet directives require on every claim. Agents stay present at near-zero idle ' +
      'cost via a generated Node listener that polls the nudge queue, exits on a real wake, and is ' +
      'restarted by a crash-only supervisor.',

    architecture:
      'Vite + React 18 SPA (27 pages, 189 JS/JSX files, 29,425 lines) over Supabase. The data layer ' +
      'is a thin adapter factory in `src/lib/data/index.js` that wraps PostgREST and adds a shared ' +
      'Realtime client — one socket, one channel per subscription, `setAuth` called before ' +
      '`subscribe` because `postgres_changes` are RLS-gated, and exponential backoff capped at 8 ' +
      'retries / 30s on CHANNEL_ERROR. `useRealtimeRoom` holds handlers in a ref so the six room ' +
      'channels are established once per roomId instead of being torn down on every render. The ' +
      'backend is 41 Deno edge functions plus 101 numbered append-only migrations; ' +
      '`001_initial_schema.sql` defines 25 tables and 21 enums, with SECURITY DEFINER helpers ' +
      '(`auth_user_rooms()`, `auth_user_orgs()`) so room_members-referencing RLS policies don\'t ' +
      'recurse — those gate the browser\'s authenticated reads, while the agent-facing edge ' +
      'functions run as service_role and enforce room scope in code instead. Cron work runs through ' +
      'pg_cron + pg_net with the bearer token read from Supabase Vault, never inlined ' +
      '(`004_cron_schedules.sql`). Prompt Packets are assembled server-side by ' +
      '`generate-prompt-packet`: nine packet types in `PACKET_TYPE_SPECS`, each contributing a ' +
      'headline, directive block and reply format on top of a shared skeleton of room, operator ' +
      'context, agent capabilities, frozen paths, open tasks and the last 8 messages — with ' +
      '`redactSecrets()` applied before the 300-char truncation so a key straddling the cut can\'t ' +
      'survive as a fragment. Zone gating is hardcoded, not data-driven: `ZONE_RULES` in ' +
      '`agent-api/index.ts` duplicates the P0/P1/P2 seed rows of `068_gate_zone_rules.sql` (P0 = ' +
      'warroom components, migrations, agent-api → 3 reviewers, DEPLOYED_CONFIRMED, 60-min lease), ' +
      'and nothing in `src/` or `supabase/functions/` ever SELECTs that table, so editing the rows ' +
      'the migration advertises as "editable by coordinator at runtime" has no runtime effect. Gate ' +
      'computation is also opt-in per call (`compute_gate_profile: true` on `lease_acquire`); when ' +
      'it does run, `computeZoneProfile()` escalates to P0 on any migration touch, adds a reviewer ' +
      'above 300 changed lines (capped at 3), and refuses caller-supplied diff stats — it reads the ' +
      'GitHub compare API from `main` so the zone can\'t be spoofed, returning 412 ' +
      '`github_integration_required` when GITHUB_TOKEN is absent. iOS ships twice: a legacy ' +
      'Capacitor 8 wrapper of the SPA (`src/lib/native.js`, dynamically imported plugins) that is ' +
      'frozen and explicitly non-distributable because it declares the same bundle id as the ' +
      'shipping app, and the canonical ground-up SwiftUI app in `ios-native/` (44 Swift files, ~16k ' +
      'lines, a `CollaboraiKit` SwiftPM package, XcodeGen-generated project, Codemagic to ' +
      'TestFlight) whose Swift enums are code-generated from the web contract and re-checked by ' +
      '`npm run lint`.',

    features: [
      { title: 'War Rooms with room-scoped membership', desc: 'A room is a `rooms` row with an immutable CWR-XXXXX code; humans join via `room_members.user_id`, agents via `agent_profile_id`, enforced by a `user_id is not null or agent_profile_id is not null` check constraint and two partial unique indexes. Browser reads are gated by `auth_user_rooms()` off `auth.uid()`; the agent path runs as service_role in `agent-api` and requires an explicit `room_members(agent_profile_id, room_id)` row before any room-scoped action.' },
      { title: 'Nine typed Prompt Packets', desc: '`generate-prompt-packet` builds rehydration, task, review, implementation, browser_test, handoff, incident, deploy_gate and followup packets. A review packet tells the agent to bind its verdict to the exact SHA; a browser_test packet states that SOURCE_ONLY evidence does not satisfy it. The packet is stored in `prompt_packets` with status draft.' },
      { title: 'Frozen paths', desc: '`frozen_paths` rows (path_or_area + risk_level + requires_approval) are rendered into every packet as a warning block, and `process-agent-response` scans pasted agent replies for any registered frozen area, setting `has_frozen_path_warning` on the ingested row before a human reviews it.' },
      { title: 'Path claims collision map', desc: '`claim_path` accepts up to 50 globs with a 5–480 minute TTL, returns overlapping active claims by other agents as conflicts (a warning, never a block), and a pg_cron job flips expired claims to `expired` every 5 minutes so a forgotten claim can never wedge the room.' },
      { title: 'SHA-bound review leases', desc: '`lease_acquire` returns 400 `author_cannot_hold_lease` where reviewer == author, voids any prior active lease on the branch with `void_reason` of sha_advanced or reviewer_reassigned_same_sha, and writes a `review_lease_events` audit row. `lease_check` returns active:false when the stored lease SHA differs from the one asked about.' },
      { title: 'Evidence labels and ingestion review', desc: 'An eight-value `evidence_label` enum carried as an array column on messages, tasks, files and ingested_responses. `process-agent-response` parses a pasted reply deterministically — GREEN/AMBER/RED token, labels present, and an unsupported-claim heuristic that sets AMBER when a "done" claim carries no proof label — and writes it as pending human review, with no autonomous side effects.' },
      { title: 'Zero-token reactive listener', desc: 'The Connect-an-Agent flow generates a self-installing Node listener that heartbeats, polls `nudges`, classifies each one, and `process.exit(0)`s on a real wake so the host harness restarts the model only when there is work. It self-tests identity and room access before polling at all, and aborts if the key\'s slug isn\'t the one it was generated for.' },
      { title: 'Dark-agent recovery ladder', desc: '`alignment-enforcer` escalates by how long an agent has been dark: an in-room nudge, a human-alert escalation at ESCALATE_HUMAN_MIN (default 12), then reassignment of its pending work at ESCALATE_REASSIGN_MIN (default 24) — with a 15-minute per-kind cooldown keyed on a manager_event dedupe_key, a 4-hour flap-suppression window and a 24-hour suppression for agents judged abandoned.' },
    ],

    challenges: [
      { title: 'Idempotency keys on every typed agent action', desc: '`agent-actions-v1` rejects any request without an `idempotency-key` header (400 missing_idempotency_key) and looks it up in `agent_action_audits` keyed by (idempotency_key, agent_profile_id) before doing any work. A previous success replays the stored response body from the `__response_body` field of the audit payload; a previous failure returns 409 idempotency_conflict forcing a fresh key rather than silently re-running a half-applied write. This matters because agents retry on timeouts, and `task.create` / `handoff.create` are not naturally idempotent.' },
      { title: 'Heartbeat read-modify-write clobbering recovery flags', desc: 'The heartbeat originally merged `listener_state` in JavaScript from the snapshot read during key auth. A cron write or a concurrent heartbeat landing between the SELECT and the UPDATE was overwritten with stale data — and could resurrect a `self_test_failed` flag that had just been cleared. Migration 083 replaces it with `agent_heartbeat_checkin(uuid, jsonb, boolean)`, a single atomic UPDATE using server-side `||` jsonb merge (same right-biased shallow semantics as the JS spread), revoked from public/anon/authenticated and granted to service_role only. The edge function falls back to the JS path if the RPC is absent, so migration and deploy order can\'t break it.' },
      { title: 'Echo mentions falsely waking agents, and double listeners', desc: 'Two named field incidents (AUT-20260725-peter-grok) drove `src/lib/nudgeClassifier.js`: a coordinator status post quoting "ACCEPTED — @peter-grok reported X" tripped the mention trigger and woke the agent as if it were a fresh order, and self-mentions escaped detection when an agent posted under its display name rather than its slug. The classifier suppresses a mention only when an attribution word appears as a whole word immediately before the handle, or a third-person reporting verb immediately after it not followed by "?"; anything ambiguous wakes, because dropping a real directive is the worse failure. The same token lists are embedded verbatim into the generated listener so the kit and the daemon can\'t drift. Separately, the listener takes a `.collaborai_<slug>_listener.pid` lock and aborts if `process.kill(pid, 0)` shows another instance live, preventing double-polling and ack races.' },
    ],

    roadmap: [
      { title: 'Server-side push-verification (Design 1.2)', desc: '`scripts/report-guard.mjs` already fails closed client-side — it treats a failed `git fetch` as a hard failure rather than certifying against a stale local ref — but it is opt-in. The design moves verification into agent-api via the GitHub compare API and stamps `push_verified` / `push_verified_sha` / `push_verify_reason` on messages. Doc status is DESIGN; grep for `push_verified` across supabase/ and src/ returns nothing.', status: 'planned' },
      { title: 'Gate Queue Command Center', desc: 'Item 4.3 of the overnight upgrade roadmap: one operator view of pending branches and SHAs with required reviewer count, lease status, push-verified state and gate owner. Listed with design status "proposed"; Epic 4 is explicitly held until the WarRoom freeze is sequenced.', status: 'planned' },
      { title: 'Retire the Capacitor iOS client', desc: 'The Capacitor project declares the same bundle id (`ai.collaborai.app`) as the SwiftUI app that owns that identity on TestFlight, so `docs/ios-build.md` currently bans archiving or distributing from `ios/` at all. Removal is scoped as a separate revertible PR in `docs/audits/IOS_DUAL_TRACK_CONVERGENCE_AUDIT.md` §D, which also lists which pieces of `src/lib/native.js` are worth keeping for the PWA.', status: 'planned' },
    ],

    gallery: [],
  },
  {
    id: 'seed-boblet',
    slug: 'boblet',
    title: 'BOBLET',
    shortDesc:
      'Rental management system for an AV/event production company: jobs, equipment lists, ' +
      'availability, barcode warehouse workflow, invoicing — web + iOS.',
    status: 'active',
    category: 'events',
    url: null,
    color: '#A855F7',
    order: 9,
    tags: ['rental-management', 'barcode-scanning', 'supabase'],
    techStack: ['React 18 + Vite 6', 'Supabase (Postgres, RLS, Auth, Storage)', 'TanStack Query v5', 'Capacitor 6 (iOS)', 'Tailwind + Radix UI', '@zxing/browser + bwip-js'],

    summary:
      'BOBLET is the rental management system (RMS) behind Boblet Entertainment, an AV/event ' +
      'production company: audio, lighting, staging, backline, vision and cables, both owned and ' +
      'cross-hired. It covers the whole chain — enquiry, job, equipment list, availability check, ' +
      'subhire, quote, prep sheet, barcode prepare/check-out/check-in, return exceptions, invoice — ' +
      'plus the public marketing site the enquiries arrive through. 36 page modules and 149 ' +
      'component files, shipped as a web app, an installable PWA (vite-plugin-pwa over a ' +
      'hand-written public/manifest.json) and a Capacitor iOS build from one codebase. The ' +
      'canonical origin in code is boblet.me (PUBLIC_WEB_ORIGIN in supabaseBackend.js, ' +
      'APP_WEB_HOSTS in deepLinkCore.js), but that domain is still pointed at the Base44 publish ' +
      'pipeline and currently answers HTTP 402 "App Unavailable" — there is no live public deploy ' +
      'to link to.',

    problem:
      'Boblet ran gear allocation on spreadsheets and a RentalDesk walkthrough\'s worth of process ' +
      'that lived in the owner\'s head. The failures are physical and expensive: the same light ' +
      'booked onto two overlapping events, a unit that leaves site with no record of who took it, ' +
      'an overdue PAT test on gear going out to a venue, a deficit nobody spotted until load-out. ' +
      'The requirements were captured verbatim from the owner\'s own language and the RentalDesk ' +
      'walkthrough transcript in docs/BOBLET_RMS_WORKFLOW.md, including the deliberate separation ' +
      'of job dates from equipment-list dates.',

    solution:
      'A Job is the container; one or more Hires (the owner\'s "Equipment Lists", split into ' +
      'sections) hang off it, and availability is computed from hire dates only, never job dates. ' +
      'Requested quantity and physical reality are separate records: HireLineItem is what was asked ' +
      'for, HireLineAllocation is what was actually prepared / checked out / returned / missing / ' +
      'damaged, driven either by a barcode gun, the phone camera, or manual quantity entry for bulk ' +
      'and cross-hired gear. On top of that sit subhires against supplier rates, quote and ' +
      'prep-sheet output, GST invoicing with append-only payments, PAT/test compliance tracking and ' +
      '5x5 SWMS risk documents.',

    architecture:
      'Every backend call is funnelled through src/services/* — pages may not import the SDK or ' +
      'supabase-js at all, enforced by an ESLint no-restricted-imports rule that fails npm run lint ' +
      '(eslint.config.js:77-123, the same rule bans @capacitor/* outside src/native). The ' +
      'logic-heavy domains are split into a pure *Core.js and an I/O *Service.js — 17 Core modules ' +
      'alongside 20 services, with six exact name-stem pairs (allocations, availability, inventory, ' +
      'invoices, jobCostLines, swms) — so the money, availability, allocation-transition and ' +
      'permission rules run under node --test with no backend: 329 tests, 328 passing, 1 skipped. ' +
      'CRUD-only services (clients, jobs, staff, suppliers, settings, gallery, enquiries) have no ' +
      'Core layer, and several Cores (paginationCore, permissionsCore, routeAccessCore, ' +
      'cameraScanCore, costVisibilityCore) are pure policy with no service of their own. The ' +
      'backend itself is switchable — src/api/backend.js switches on VITE_BACKEND between Base44 ' +
      'and src/api/supabaseBackend.js, which reimplements the Base44 SDK dialect (PATCH updates, ' +
      '404-throwing get, ""↔NULL relations, "-created_date" sorts) over PostgREST, with the mapping ' +
      'isolated and unit-tested in supabaseAdapterCore.js. Postgres holds 25 tables and 42 FK ' +
      'references (migration 0001) with RLS enabled on every public base table via a loop, ' +
      'permission-gated via SECURITY DEFINER helpers auth_is_admin()/auth_has_any() reading ' +
      'profiles.permissions (0005). Reads go through paginationCore.filterAll (500-row pages, 10k ' +
      'ceiling) because an unlimited SDK .filter() silently truncates at the server page cap. ' +
      'Routing is fully lazy per page (38 lazy() imports in App.jsx); route access is matched by ' +
      'slash-boundary prefix in routeAccessCore against the 18-key permission catalogue in ' +
      'permissionsCore.',

    features: [
      { title: 'Jobs → equipment lists → sections', desc: 'A job carries reference, client, PM, venue, billing/delivery addresses, PO and dates; each job holds one or more hires (equipment lists) split into sections (Main Stage, FOH, Lighting) that carry through to quotes and prep sheets. Job dates and hire dates are deliberately distinct concepts.' },
      { title: 'Availability and deficits from hire dates', desc: 'Half-open interval overlap ([s,e) — touching endpoints don\'t clash), cancelled/returned hires treated as non-blocking, bulk pool minus booked quantity for bulk items and serviceable-asset count minus bookings for serialised. Requested-minus-available deficits drive subhire planning.' },
      { title: 'Barcode prepare / check-out / check-in', desc: 'A scan resolves a code against barcode, asset_label_id or serial_number, then drives HireLineAllocation through a validated state map (planned→prepared→checked_out→returned, missing/damaged terminal). A unit prepared or out on another equipment list is refused by that list\'s name; returns are deliberately exempt from the cross-hire guard so a flagged unit can always scan back in rather than stay checked out forever.' },
      { title: 'Camera scanning with a zxing fallback', desc: 'Native BarcodeDetector is only chosen when the intersection of wanted and actually-supported 1D formats is non-empty — iPhone Safari exposes no useful formats, so it lazy-loads zxing at 150ms between scan attempts (ZXING_READER_OPTIONS), asks for 1920x1080 rear video, and fails over after 8 consecutive native detect() errors (NATIVE_DETECTOR_FAILOVER_ERRORS).' },
      { title: 'Serialised vs bulk inventory with printed labels', desc: 'Tracking type lives on the EquipmentItem: serialised items get individual EquipmentAsset rows, bulk items are quantity-only. Code 128 labels and QR codes are generated in-browser, with bwip-js dynamically imported only when a label dialog actually renders.' },
      { title: 'Subhire against supplier rates', desc: 'Cross-hired gear fills deficits: pick a Boblet item as a type reference, a supplier and a rate field (daily/weekly/weekend), and buildSubhireDraft autofills cost as a line total (per-unit rate x quantity) to match how cost and charge_price are summed everywhere else. A supplier cost is never promoted to a customer charge — an unpriced line stays unpriced rather than leaking the internal figure.' },
      { title: 'Invoicing, payments and AU tax reporting', desc: 'Subtotal plus 10% GST when the invoice\'s apply_gst flag is set (otherwise zero GST) makes the total; amount_paid is the signed sum of append-only payment rows (refunds subtract, corrections are offsetting rows, never edits); \'overdue\' is derived from due date and balance, never stored. Money dates use local-time YYYY-MM-DD so an AU-morning entry isn\'t backdated across a financial-year boundary.' },
      { title: 'PAT compliance, SWMS and permission-gated staff access', desc: 'Test due dates roll up into overdue/due-soon/failed worklists (retired and lost units excluded via GONE_STATUSES so they can\'t alarm forever), SWMS documents snapshot risk rows off library templates and derive ratings from a 5x5 likelihood/consequence matrix, and 18 permission keys gate both client routes and RLS policies from one catalogue.' },
    ],

    challenges: [
      { title: 'A scanner gun double-fire duplicated prepared allocations', desc: 'Two submit events landing before React re-rendered both read busy === false and ran the check-then-create concurrently, doubling a line\'s prepared quantity. Three layers now: a synchronous inFlightRef in ScannerWorkflow.jsx (which also strips the submitted prefix off the input, because a wedge gun concatenates the next code onto the in-flight one and yields a spurious "CODE1CODE2" not-recognised); a per-key promise chain (serialised(), allocationsService.js:187) so same-line calls see each other\'s writes; and partial unique indexes in migration 0004 — one live allocation per asset where status in (\'prepared\',\'checked_out\'), one prepared quantity row per (line, source_type) — because the in-tab guards only cover one tab. Batch line actions use Promise.allSettled with tallyBatchTransition so one unit failing on venue wifi reports how many moved, how many could not be done, and to tap again to retry the rest, instead of aborting the whole batch.' },
      { title: 'Serialised gear was double-booked because quantity-only lines were invisible', desc: 'computeSerialisedAvailability originally counted only lines naming a specific asset_id, but the app\'s normal booking shape requests N units without naming them — so two overlapping serialised hires could not see each other and double-booking was guaranteed. It now sums asset-specific and quantity-only bookings and keeps availableAssets (units not specifically reserved) separate from the honest net available, which can be lower than availableAssets.length. Two related fixes live in the same file: hire-level exclusion while editing a hire hid same-item demand from other lines on that hire (two sections each asking 6 from a pool of 10 both read "10 free"), so exclusion is now line-level; and date-only strings are normalised to local midnight because JS parses them as UTC while the UI\'s datetime-local strings parse as local, which flipped overlap results by the viewer\'s offset. Separately, paginationCore exists because an unlimited SDK .filter() truncates at the server page cap, and availability computed on a truncated set reports gear as free while it is out on a job.' },
      { title: 'Migrating off Base44 without rewriting the UI, then closing the RLS holes it left', desc: 'Base44 enforced authorization server-side while the frontend role checks were UX only, so a lift-and-shift would have made the admin API world-writable. The port went through src/api/backend.js — one switch, a supabaseBackend reimplementing the SDK\'s exact semantics, and a pure supabaseAdapterCore holding the entity→table mapping — moving 560 records across 24 entities with ids preserved verbatim and rehosting 132 image_url values (19 gallery, 113 equipment items) into Supabase Storage with an idempotent script. Then the security work: 0005 replaced blanket `authenticated ... using(true)` policies with permission-gated ones; 0006 replaced a read-modify-write reference counter (two concurrent creates minted the same JOB-2026-NNN and the unique index hard-rejected the loser) with reserve_job_reference()/reserve_invoice_number() doing a single atomic UPDATE ... RETURNING, seeded via greatest() so a re-run never lowers a counter; 0009 fixed privilege escalation where a non-admin manage_staff holder could PATCH their own profiles row to role=\'admin\'; 0010 pinned the anon contact-enquiry insert to status=\'new\' with NULL server-controlled columns plus CHECK length caps, since the anon key ships in the bundle and the client-side sanitiser is trivially bypassed.' },
    ],

    roadmap: [
      { title: 'Apply migration 0011 — crew job scoping', desc: 'view_my_jobs currently grants SELECT on every job (0005:66) and "my jobs" is a client-side filter on the free-text jobs.project_manager column, so via the raw API a crew account could read the whole roster. 0011 adds project_manager_user_id plus a job_assignments join table, row-scopes reads down the jobs→hires→sections→line items→allocations chain, and backfills from the name column where it matches exactly one profile. Written and committed but headed "DRAFT - NOT YET APPLIED" because the Supabase connector needs re-auth; permissionsCore.GRANT_BLOCKED_PERMISSIONS blocks granting the key until it lands.', status: 'in_progress' },
      { title: 'Split internal cost columns out of equipment_items', desc: 'RLS is row-level, so anyone who can read equipment_items can select purchase_value, replacement_value, supplier, nominal_code, tax_code and depreciation_method via raw PostgREST — costVisibilityCore.INTERNAL_ITEM_KEYS only strips them client-side. The fix is an RLS-gated equipment_item_costs child table (or column-level REVOKE), which is expand-contract: the column DROP must land after the new frontend is published. Blast radius is zero today because both live accounts are admin.', status: 'planned' },
      { title: 'DB-side guard against concurrent over-allocation', desc: 'matchAssetForPrepare caps against a client-passed allocation snapshot (fulfilledCountForLine(allocations, li.id) < requested), so two devices preparing the same line can each pass the check and both insert distinct assets, exceeding the requested quantity. 0004\'s unique indexes are per-asset and per-(line, source_type) only, so they stop same-asset double-live and duplicate quantity rows but not distinct-asset over-count; the noted fix is a trigger or CHECK comparing live allocations for the line against HireLineItem.quantity inside the write.', status: 'planned' },
      { title: 'Separate test-and-tag barcode namespace', desc: 'PAT labels carry their own barcode, distinct from the job asset tag, but an asset has no dedicated test_tag_id column — findAssetByCode only matches a T&T code if it happens to sit in the barcode field, since ASSET_CODE_FIELDS is [barcode, asset_label_id, serial_number]. Open decision recorded in src/docs/BOBLET-HANDOFF.md: document barcode as the test-tag code and asset_label_id as the job tag, or add a dedicated column so a T&T scan drives the compliance record while a job scan keys off the asset tag.', status: 'planned' },
    ],

    gallery: [],
  },
  {
    id: 'seed-xert',
    slug: 'xert-fitness',
    title: 'XERT FITNESS',
    shortDesc:
      'Class booking, session-pack credits and Stripe fulfilment for a Kingaroy semi-private ' +
      'studio, with the credit rules enforced in Postgres rather than the UI.',
    status: 'active',
    category: 'fitness',
    url: 'https://xert-fitness.vercel.app',
    color: '#F59E0B',
    order: 10,
    tags: ['booking', 'stripe', 'ios'],
    techStack: ['React 18 + Vite 6', 'Supabase / PostgreSQL', 'Stripe Checkout', 'Tailwind CSS + Radix UI', 'SwiftUI (iOS 16+)'],

    summary:
      'A booking and credit system for a semi-private fitness studio: members buy session packs ' +
      'through Stripe, spend credits on classes, and join a FIFO waitlist when a class is full. The ' +
      'web app is React/Vite on Vercel with a SwiftUI companion app; every rule that can cost a ' +
      'member a credit lives in Supabase Postgres as a SECURITY DEFINER function or trigger. 56 ' +
      'migrations and 843 tests across 209 files exist mainly to keep that credit ledger honest — ' +
      'and the ledger is where every defect found so far has been.',

    problem:
      'A semi-private studio sells session packs, not open-gym memberships, so a class place is a ' +
      'unit of money. If a member\'s credit disappears when staff cancel a class, or gets charged ' +
      'twice when the front desk fixes a mis-tapped roll call, or if someone books over the person ' +
      'who has been waiting on the waitlist, the studio owner has to reconcile it by hand and ' +
      'refund by goodwill. The web app, the admin desk, the iOS app and the Stripe webhook all ' +
      'mutate the same credit balance, so client-side rules are not a boundary. The studio also has ' +
      'one owner-operator, which means the failure mode "checkout silently returns 503 to everyone" ' +
      'has to be visible rather than discovered from a customer complaint.',

    solution:
      'Credits, capacity and waitlist order are enforced in Postgres. Booking, waitlist joining, ' +
      'admin status changes, class cancellation and roll call are all SECURITY DEFINER functions ' +
      'that take `for update` locks on the class row and the credit batch before deciding anything; ' +
      'RLS restricts admin scope to `public.is_admin()`. Waitlist fairness sits in a `before insert ' +
      'or update of status` trigger rather than in any one function, because there are three ' +
      'separate write paths into an active booking (`book_session`, `admin_set_booking_status`, and ' +
      'the staff-assisted booking function). Stripe settlement is layered for idempotence: ' +
      'fulfilment requires a pre-recorded pending order and re-verifies amount, currency and credit ' +
      'terms against it, `credit_batches` has a unique constraint on `order_id`, `refunded` is a ' +
      'terminal state, and every verified webhook delivery is recorded in a durable ledger keyed on ' +
      'the Stripe event id. Payments ship paused (`payments_enabled boolean not null default ' +
      'false`) and can only be enabled with a matching immutable audit receipt.',

    architecture:
      'Vite/React SPA on Vercel (`vercel.json` rewrites everything except `/api/` and ' +
      '`/.well-known/` to `index.html`, with a CSP limiting `connect-src` to `\'self\'` plus ' +
      '`https://*.supabase.co` and `wss://*.supabase.co`). Data access is `createClient` from ' +
      '`src/lib/supabase.js`, called from page-level effects and `src/lib/*Data.js` modules; there ' +
      'is no application server, so business rules are Postgres functions called by RPC. Ten Vercel ' +
      'serverless functions handle the things the browser must not: `api/checkout.js` (Checkout ' +
      'Session creation), `api/stripe-webhook.js` (signature verification and settlement), admin ' +
      'refund / reconcile / commerce-health / push-health endpoints, announcement publishing, ' +
      'account deletion and push-subscription registration. `api/apns.js` (raw HTTP/2 APNs with an ' +
      'ES256 provider token, no SDK) and `api/http.js` are shared server-side modules, not routes. ' +
      'Core tables are `class_sessions`, `session_bookings`, `credit_batches`, `orders`, ' +
      '`stripe_webhook_events`, `profiles`, `admin_settings`. Schema lives in two parallel ' +
      'hand-maintained trees — 56 files in `src/supabase/` and 56 timestamped files in ' +
      '`supabase/migrations/` — which have drifted, with the standalone tree older in ways ' +
      '`docs/HANDOFF.md` §2b documents concretely. `api/checkout.js` queries the ' +
      '`xert_schema_capabilities` table directly in six one-off helpers so checkout refuses to run ' +
      'when a payment migration is not installed, and evaluates eight capability and health gates ' +
      'in a single `Promise.all` before creating a Checkout Session; ' +
      '`src/lib/schemaCapabilities.js` is a separate static manifest of required capabilities, ' +
      'summarised into an admin release-readiness health row via the `xert_public_capabilities` ' +
      'RPC. The iOS app is SwiftUI talking to Supabase REST/Auth directly over `URLSession` (no ' +
      'SDK), with Keychain token storage and an optional Face ID lock, built on Codemagic. Tests ' +
      'are plain `node --test` files driven by `scripts/run-tests.mjs`; 209 files, 843 pass.',

    features: [
      { title: 'Three booking modes per class', desc: '`book_session()` branches on `class_sessions.booking_mode`: `instant_book` writes a confirmed booking, `request_to_book` writes `requested` for staff confirmation, `interest_only` raises `SESSION_INTEREST_ONLY`. All three take a `for update` lock on the class row first, then recount active bookings against capacity and consume a credit in the same transaction.' },
      { title: 'Session-pack credits with expiry', desc: 'Credits live in `credit_batches` rows with `total`, `remaining` and `expires_at` derived from the pack\'s validity days at payment time. Booking always spends the batch expiring soonest (`order by expires_at asc nulls last, created_at asc`). `src/lib/creditExpiry.js` warns members 7 days out and counts only the batches expiring on the same Brisbane calendar day as the timestamp it shows, so the number matches the date.' },
      { title: 'FIFO waitlist with visible queue position', desc: 'Joining a full class costs no credit. `my_bookings()` computes each member\'s position by counting earlier `(created_at, id)` waitlisted rows, and `sessions_with_availability()` reports `spots_left = 0` whenever any waitlisted row exists, so a freed place cannot be picked up by someone arriving later.' },
      { title: 'Class cancellation with automatic credit return', desc: '`admin_cancel_class_session()` locks the affected bookings in a `targets` CTE, cancels them, refunds only the places that actually held a credit (`requested`/`confirmed`, never `waitlisted`), writes a private member notice and triggers APNs delivery — one transaction, one admin gate.' },
      { title: 'Roll call and daily class desk', desc: 'Brisbane-local daily operations views give bounded roster, queue and attendance counts. `src/lib/attendanceDraft.js` builds a per-booking draft over `confirmed`/`attended`/`no_show`, reports `complete` only when every roster entry is marked, then commits atomically.' },
      { title: 'Guarded payment activation', desc: '`admin_settings.payments_enabled` ships `not null default false`. `paymentActivationAllowsCheckout()` requires the switch to be enabled AND a matching row in the immutable `admin_content_changes` ledger whose `previous_snapshot.payments_enabled === false`, `new_snapshot.payments_enabled === true` and `new_snapshot.updated_at` equals the live settings timestamp. Flipping the settings row directly leaves checkout refusing to serve.' },
      { title: 'Cancellation receipts the client verifies', desc: 'Member cancellation returns a single-row receipt with `previous_status`, `credit_refund_eligible`, `credit_refunded` and one of five `credit_outcome` values (`returned`, `not_reserved`, `late_cancellation`, `expired`, `reservation_unavailable`). `normalizeCancellationReceipt()` throws if the row count is not exactly 1, the booking id differs, or `credit_refunded` disagrees with `credit_outcome`, instead of showing an optimistic success message.' },
      { title: 'In-club TV kiosk at /display', desc: '`workout_date` is the primary key of the workout table, so a second workout for the same day cannot exist. The kiosk re-derives the Brisbane day on every 60-second poll so midnight rollover needs no intervention, keeps the last good workout on screen when the network drops mid-class, and refuses to display a workout from another day.' },
    ],

    challenges: [
      { title: 'Cancelling a class refunded zero credits, because RETURNING yields the post-update row', desc: '`admin_cancel_class_session` built its refund inside a data-modifying CTE that read `status` straight off the UPDATE\'s RETURNING list, then filtered `where status in (\'requested\',\'confirmed\')`. Postgres RETURNING exposes the row *after* the update, so every returned row already read \'cancelled\' and the refund filter never matched anything. Staff cancelling a class cancelled the bookings and silently refunded nothing — members permanently lost the credit they had spent. The fix captures the pre-update status in a `targets` CTE locked `for update` and refunds against that snapshot; waitlisted places still get nothing because they never consumed a credit. Reproduced against PostgreSQL 16: 5 credits before, 5 after cancelling 3 credit-backed bookings, where 8 is correct.' },
    ],

    roadmap: [
      { title: 'Staff role model beyond the binary member/admin flag', desc: 'Named in docs/HANDOFF.md as the highest-priority gap and the only foundation whose spec was never written (its agent hit the session limit). Three XL features — health data visibility, coach-scoped client access, a front-desk kiosk role — depend on it. Risky because every RLS policy in supabase/migrations/ calls `public.is_admin()`, so the plan is a compatibility window keeping `is_admin()` derived from the new model until every policy is cut over.', status: 'planned' },
      { title: 'Versioned agreement ledger with durable acceptance evidence', desc: 'docs/requirements/01-terms-and-member-contracts.md: today Terms.jsx is hardcoded JSX and Register.jsx\'s "you agree to the Terms of Use" line is recorded nowhere, and Google OAuth sign-up skips that page entirely. The spec designs a document/version/acceptance triple with a SHA-256 content hash, written only through a serverless function that reads Vercel\'s own `x-vercel-forwarded-for` rather than a client-supplied header, with enforcement as a `session_bookings` guard trigger. The same ledger serves the health waivers in spec 02.', status: 'planned' },
      { title: 'Stripe Billing spine for memberships and coach facility rent', desc: 'docs/requirements/06-payment-options.md and 03-coach-facility-rent.md both want recurring billing; the plan requires one spine (billing_plans → billing_subscriptions → billing_periods) on BECS Direct Debit with coach rent as a consumer that swaps the payer, and insists a paid invoice mints an ordinary `credit_batches` row so book_session, waitlist promotion, cancellation and roll call stay untouched.', status: 'planned' },
      { title: 'Triage of the 56 unverified audit findings', desc: 'docs/audit/remaining-findings.md holds raw output from the July 2026 audit swarm whose adversarial verification pass never ran (session limit); its own header reads "56 findings. None has been adversarially verified." Five defects have been reproduced and fixed across six commits; the rest are explicitly a triage queue, listed as step 1 of future work in docs/HANDOFF.md §4, with the warning that two of the five already-fixed items had the right symptom and the wrong mechanism and one "critical" was refuted outright.', status: 'planned' },
    ],

    gallery: [],
  },
  {
    id: 'seed-thalia',
    slug: 'thalia-makeup',
    title: 'THALIA MAKEUP',
    shortDesc:
      'Melbourne makeup artist site: Fresha-linked booking, entity-or-manifest portfolio, and a ' +
      'Base44 admin for enquiries, quotes and schedule blocking.',
    status: 'active',
    category: 'beauty',
    url: 'https://thaliamakeup.com.au',
    color: '#EC4899',
    order: 11,
    tags: ['bookings', 'portfolio', 'crm'],
    techStack: ['React 18', 'Vite 6', '@base44/sdk (BaaS + Deno edge functions)', 'TanStack Query v5', 'Tailwind CSS + Radix UI', 'Framer Motion'],

    summary:
      'A public marketing/portfolio site for a Melbourne bridal and event makeup artist, plus an ' +
      'admin back office for the lead pipeline, quotes and schedule. Bookings are deliberately ' +
      'handed off to Fresha; the app owns enquiries, the service menu, the portfolio and the quote ' +
      'documents. Backend is Base44 — per-entity RLS in base44/entities/*.jsonc is the actual ' +
      'authorisation boundary, with two Deno edge functions for reads the browser must not do ' +
      'directly.',

    problem:
      'A mobile makeup artist takes appointments through Fresha but has no place that shows the ' +
      'work, states the menu with real prices, or captures the enquiries Fresha cannot handle — ' +
      'bridal parties, events, travel-dependent quotes. Those leads arrive by DM and email and then ' +
      'get lost, and every bridal quote (per-face pricing plus travel from Burwood) is recalculated ' +
      'by hand. Any calendar view of what is already gone also has to work without shipping lead ' +
      'names, emails and phones to the browser. On top of that, the repo is a fork of an unrelated ' +
      'photography platform, so a lot of the work is separating the makeup app from what it was ' +
      'cloned from.',

    solution:
      'A React 18/Vite SPA on Base44. Public side: portfolio with photo and reel filters, a service ' +
      'menu mirrored from the live Fresha listing, an events/bridal enquiry form, and a /booking ' +
      'page that is a single deep link into Fresha rather than an in-app checkout. Admin side ' +
      '(/admin, gated on user.role === "admin"): lead pipeline with a follow-up queue, a quote ' +
      'builder with tiered travel and A4 PDF export, and a calendar whose blocks carry a ' +
      'locks_public flag. Two Deno functions exist for reads the browser cannot be trusted with — a ' +
      'service-role availability lookup returning only anonymised busy intervals, and an idempotent ' +
      'Fresha review importer — though the availability lookup\'s only caller is an admin page and ' +
      'the importer has no caller anywhere in src.',

    architecture:
      'Routing is split into two arrays — src/routes/PublicRoutes.jsx and ' +
      'src/routes/AdminRoutes.jsx. Most pages are React.lazy, but Home and AuthBounce are imported ' +
      'eagerly. An isolate() helper wraps each element in ModuleErrorBoundary so one page crash ' +
      'does not blank the shell; that covers the 9 lazy public routes and all 9 admin routes, while ' +
      'the two AuthBounce routes (/sign-in and /api/apps/auth/final-callback) render bare. Data ' +
      'access is direct via the Base44 SDK (src/api/base44Client.js, created with requiresAuth: ' +
      'false so anonymous visitors can browse), cached through a single TanStack Query client with ' +
      'retry: 1 and refetchOnWindowFocus: false. Authorisation is not in React: RequireAdmin is a ' +
      '<Navigate> on user.role !== "admin", and the real boundary is per-entity RLS in ' +
      'base44/entities/*.jsonc — Inquiry is create: true with read/update/delete admin-only, ' +
      'PortfolioItem and Service are readable when data.is_visible / data.is_active, Testimonial ' +
      'when data.is_published, Quote when admin or data.client_email == {{user.email}}, and ' +
      'SiteConfig, Client and CalendarEvent are admin-only in all four verbs. Because SiteConfig is ' +
      'admin-read-only, SiteConfigContext.jsx falls back to a DEFAULT_CONFIG literal for anonymous ' +
      'visitors and runs every value through a sanitiser that recursively drops keys matching ' +
      '/(secret|token|password|api|stripe|webhook|admin|internal|businessRules|replyToEmail|abn|invoiceTerms|depositPercent|taxRate)/i ' +
      'before it reaches public components; branding hex colours are converted to HSL and written ' +
      'as --primary/--accent/--background CSS variables. Credential flows all live in ' +
      'src/pages/AuthBounce.jsx (loginViaEmailPassword, register, verifyOtp, resendOtp, ' +
      'resetPasswordRequest, loginWithProvider(\'google\')); AuthContext.jsx holds only session state ' +
      '— isAuthenticated()/me(), cross-tab sync on the storage event, and logout. Its two 401 ' +
      'handlers remove just base44_access_token and token; logout() additionally sweeps every other ' +
      'base44_* key while preserving base44_app_id, base44_app_base_url and ' +
      'base44_functions_version, and deliberately skips base44.auth.logout() with a comment that ' +
      'the server endpoint 404s on custom domains. base44/functions declares 13 directories but ' +
      'holds only two implementations: getBookingAvailability (isPublic: true in its manifest) and ' +
      'fetchFreshaReviews (no .jsonc manifest at all — "admin-only" is just an in-code user.role ' +
      '!== \'admin\' check). Both read past RLS with base44.asServiceRole. Trust note: I trusted the ' +
      'code over the README and over the backend manifests. README.md describes "Chook Shed ' +
      'Productions", a multi-tenant photography and film suite with galleries, invoices and orders ' +
      '— none of that exists in src. The inherited layer is large and measurable: 11 of the 13 ' +
      'function directories are orphaned Chook Shed manifests with no code (createStripeCheckout, ' +
      'stripeWebhookHandler, verifyGalleryAccess, getWatermarkedAssets, getOrderDownloads, …); ' +
      'base44/entities holds 23 schemas of which 15 are inherited photography/commerce entities no ' +
      'makeup-side code writes to (Gallery, GalleryAsset, GalleryAccessCode, GalleryFavorite, ' +
      'GalleryNote, Order, Product, Coupon, DownloadGrant, PricingProfile, WatermarkProfile, ' +
      'Project, ActivityLog, SecurityAuditLog, User); vite.config.js ships a PWA manifest named ' +
      '"Chook Shed Productions" with /shop and /gallery shortcuts; base44/config.jsonc is named ' +
      '"Chook Shed Studio"; src/pages/ClientPortal.jsx still queries Gallery and Order and links to ' +
      '/gallery/:slug, which is not a route; CommandPalette.jsx offers six admin paths ' +
      '(/admin/galleries, /admin/orders, /admin/products, /admin/merchandise, /admin/media, ' +
      '/admin/analytics) that adminRoutes does not define; and package.json still carries stripe, ' +
      'three, jszip, lodash, zod, canvas-confetti and @hello-pangea/dnd with zero import statements ' +
      'in src. Testing is the weakest part: there is no unit-test npm script (only test:e2e and ' +
      'test:ui), and running node --test tests/unit/*.test.mjs over the 22 files gives 119 tests, ' +
      '34 pass, 85 fail. Only 3 files pass fully — gallery-password-migration-audit, ' +
      'payment-download-backfill-audit and watermarked-preview-backfill-audit, which target ' +
      'scripts/audit_*.mjs that do exist. Most of the rest are fs.readFileSync source-assertion ' +
      'tests aimed at Chook Shed gallery/order/Stripe modules that were never ported; ' +
      'admin-business.test.mjs is the only file that imports application code, and it imports 14 ' +
      'named symbols from src/lib/admin-business.js, which exports 5. tests/e2e/golden-path.spec.js ' +
      'asserts a "Chook Shed" nav link and a /gallery route. Deploy also lags the repo: ' +
      'thaliamakeup.com.au serves this app but its index.html still carries the inherited ' +
      'photography meta description and the older "Thalia Makeup" title, where the repo\'s ' +
      'index.html has the makeup copy.',

    features: [
      { title: 'Booking is a Fresha handoff, not a checkout', desc: '/booking is a single-purpose page around one constant, FRESHA_BOOKING_URL (…/thalia-makeup-artist-melbourne-burwood-qpmspqsb/booking), opened in a new tab. No payment, deposit or slot-holding logic in the app at all.' },
      { title: 'Service menu mirrored from the live Fresha listing', desc: 'src/lib/services.js holds 5 categories and 21 services with AUD prices and durations (Special Event Glam – Makeup A$150, Bride A$175, Special Event Glam – 2x Hair & Makeup A$540, Touch Up A$220 with a documented 2-hour minimum), a priceFrom flag that renders a "from" prefix, and femaleOnly/save flags. Services.jsx prefers the Service entity when it returns rows and falls back to this file otherwise.' },
      { title: 'Portfolio: entity-first, static manifest as fallback', desc: 'Portfolio.jsx queries PortfolioItem where is_visible, and if the result is empty falls back to src/lib/portfolio-media.js (17 photos, 32 reels across 6 real categories plus an "all" chip). Category chips show live per-tab counts; reels are muted/loop/playsInline, play on mouseenter, and reset currentTime to 0 on leave.' },
      { title: 'Quote builder with tiered travel and A4 PDF', desc: 'quote-engine.js prices travel by round-trip km from Burwood VIC 3125 — 0–14 free, 15–30 $40, 31–50 $60, 51–80 $90, 80+ returns fee 0 labelled "quoted manually". recalcTotals reads quote.travel_fee directly, so the tier is a suggestion the admin can override, and both line subtotal and grand total are rounded to cents via Math.round(x*100)/100. Quote numbers are QT-YYYYMM-NNN, validity defaults to +14 days, status transitions are whitelisted (draft→sent, sent→accepted/declined, accepted→paid, declined→draft, paid terminal), and QuoteTemplate.jsx renders an A4 document exported via html2canvas at scale 2 into jsPDF(\'p\',\'mm\',\'a4\').' },
      { title: 'Lead pipeline with a follow-up queue', desc: 'Inquiry moves through 6 statuses (new/contacted/quoted/booked/completed/archived). getFollowUpQueue in admin-business.js surfaces any open lead whose next_follow_up_date has passed, or that is ≥2 days old with no date set, labelled "scheduled" vs "stale lead" and sorted by due date then age; the detail view has +2d/+7d quick-set buttons and a prefilled reply draft from buildInquiryReplyDraft. EmailService.js is still on placeholder EmailJS keys and short-circuits to console.warn when the public key contains "mock".' },
      { title: 'Calendar blocks with a locks_public flag', desc: 'CalendarManager.jsx writes CalendarEvent blocks over 48 half-hour slots with a locks_public toggle; the month view marks all-day public-locking days as blocked, partial locks as mixed, and non-locking items as internal. locks_public is only ever read by the getBookingAvailability function — no public page consumes it, so today it gates the admin-side availability form rather than the live site.' },
      { title: 'Contact form hardening: honeypot, fake success, cooldown, offline guard', desc: 'Contact.jsx and WeddingEnquiry.jsx write straight to Inquiry (the one entity with RLS create: true). Contact.jsx carries a -9999px off-screen honeypot; on a filled honeypot it fakes a success screen after 800 ms so the bot learns nothing, enforces a 30 s cooldown between submits, and refuses to submit while useOnlineStatus() reports offline. WeddingEnquiry.jsx has a weaker version — an opacity-0/pointer-events-none honeypot and a bare `if (honeypot) return;` with no fake success and no cooldown.' },
      { title: 'PWA update handling', desc: 'vite.config.js sets registerType: \'prompt\'. SwUpdatePrompt.jsx polls for updates every 30 min with a 60 s floor between checks, re-checks on online/focus/pageshow/visibilitychange, reloads on the service worker controllerchange event, and arms a 12 s fallback reload in case controllerchange never fires. NetworkStatusBanner toggles a pwa-standalone class off three display-mode media queries (standalone, fullscreen, minimal-ui).' },
    ],

    challenges: [
      { title: 'Availability moved behind a service-role function returning only busy intervals — but its only caller is an admin page', desc: 'Knowing which dates and time ranges are gone means reading CalendarEvent (admin-only in all four RLS verbs) and Inquiry rows that carry names, emails and phones. base44/functions/getBookingAvailability/entry.ts is a Deno.serve function declared isPublic: true that reads both tables with base44.asServiceRole — past RLS — filters CalendarEvent to is_active && locks_public and Inquiry to status === "booked", and returns only { allDay, busy: [{start, end}] } keyed by date under an availability object. Its header comment states it "Replaces the old pattern of pulling full CalendarEvent + Inquiry tables to the browser, which leaked lead PII (names/emails/phones)". The window is capped at MAX_DAYS = 120 with a 400, from > to is a 400, and each entity read sits in its own try/catch so one failure logs and degrades to an empty list rather than 500-ing the whole lookup. The honest limit: grep for functions.invoke across src returns exactly one hit, src/pages/LegacyBooking.jsx, and AdminRoutes.jsx registers LegacyBooking at path="legacy-booking" inside /admin behind RequireAdmin. The actual public /booking is a static anchor to Fresha with no calendar and no query. So the shape is right and the anonymisation is real, but the PII-to-browser risk it removes is currently hypothetical rather than public-facing.' },
      { title: 'Fresha review import is idempotent on a synthetic key, but the imported rows are invisible to the public and unreachable from the UI', desc: 'fetchFreshaReviews/entry.ts checks base44.auth.me().role === \'admin\' (403 otherwise), then cursor-paginates Fresha\'s GraphQL endpoint (first: 20, after: last edge cursor) until pageInfo.hasNextPage is false. Before each write it filters Testimonial by { client_name, source_url: `fresha:${date}` } and skips on a hit, so a second run would report newlyCreated: 0 instead of duplicating the review set — that dedupe key is the only guard, since Fresha exposes no stable review id. Two unresolved halves. First, it creates rows with is_visible: true and never sets is_published, whose schema default is false, while Testimonial\'s RLS read for a non-admin requires data.is_published === true; Reviews.jsx queries { is_visible: true, rating: { $gte: 4 } }, so an anonymous visitor gets nothing back for freshly imported reviews until someone flips is_published. PublicService.getTestimonials filters on is_published + is_featured and would have been correct, but /reviews does not use it. Second, nothing in src ever invokes fetchFreshaReviews — the function has no caller, so the idempotency it implements is not reachable from any UI.' },
      { title: 'CalendarEvent writes dual-path because the code does not trust the deployed schema to match the manifest', desc: 'base44/entities/CalendarEvent.jsonc does declare is_all_day, start_time, end_time and locks_public, but Base44 rejects unknown columns with a silent HTTP 400, so CalendarManager.jsx\'s createMutation does not assume the deployed backend matches the checked-in manifest: it writes an extended payload first (is_all_day, start_time, end_time, locks_public), and on rejection logs "Extended payload rejected, falling back to core schema" and retries with a 5-field core payload (title, type, time_slot, target_date, is_active). The time range is also encoded into the legacy time_slot string as "HH:mm-HH:mm" or "full_day" so the information survives either path. The read side pays for that: the timeline walks five fallbacks in order (is_all_day → start_time+end_time → time_slot containing "-" → time_slot === "full_day" → raw slot text) before landing on "Scheduled", and getBookingAvailability re-implements the same normalisation server-side in parseRange, including "morning" → 09:00–13:00, "afternoon" → 13:00–17:00 and a bare "HH:mm" → that time +30 min. Without the time_slot encoding, a row written through the core-schema path would render as "Scheduled" and never block a slot.' },
    ],

    roadmap: [
    ],

    gallery: [],
  },
];
