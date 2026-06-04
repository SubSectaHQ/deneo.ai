/**
 * Seed data for all six projects.
 * Edit this file to update content without touching UI components.
 * Fields map 1:1 to the Project entity schema.
 */

export const SEED_PROJECTS = [
  {
    id: 'seed-canitick',
    slug: 'ticketing-os',
    title: 'CAN I TICKET',
    shortDesc: 'Modern event ticketing platform with real-time seat selection, Stripe payments, and organiser tooling.',
    status: 'active',
    category: 'ticketing',
    url: 'https://canitick.it',
    color: '#3B82F6',
    order: 1,
    tags: ['Ticketing', 'Payments', 'Event Management'],
    techStack: ['React', 'Node.js', 'PostgreSQL', 'Stripe', 'TypeScript'],

    summary:
      'CAN I TICKET is a ticketing platform built specifically for live events in Australia. It handles the full purchase journey — seat selection, payment, and delivery — with an organiser backend for managing events, scanning, and reporting.',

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
      { title: 'QR Ticket Delivery', desc: 'Ticket delivery via email with QR codes compatible with the CANISCAN scanner app.' },
      { title: 'Reporting', desc: 'Sales reports, attendee lists, and revenue breakdowns accessible to organisers.' },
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
      'CANISCAN is the companion check-in application for CAN I TICKET. It gives door staff a fast, reliable QR scanner that works even without internet connectivity, syncing attendance records back to the main system when a connection is restored.',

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
      'A React frontend with a role-based access model — clients see their own programs and history, the trainer sees everything. Programs are structured as nested content blocks. Check-ins are form submissions stored against the client record. Stripe handles digital product purchases.',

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
      { title: 'Integrated ticketing', desc: 'Direct ticket purchasing for group allocations via CAN I TICKET integration.', status: 'planned' },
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
      'SUBSECTA is a platform built for the underground music and arts community in Australia. It gives artists, DJs, promoters, and venues a dedicated space — separate from mainstream social networks — to connect, share work, and organise events.',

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
        desc: 'Promoters needed to review submissions, mark accepted/rejected, and notify submitters — all without email leaving the platform. Built a submission state machine with in-app notifications.',
      },
    ],

    gallery: [],

    roadmap: [
      { title: 'Mix player', desc: 'Embedded audio player for mix files uploaded directly to the platform.', status: 'in_progress' },
      { title: 'Ticketing integration', desc: 'Native ticket purchase for events via CAN I TICKET.', status: 'planned' },
      { title: 'Label and collective pages', desc: 'Group pages for record labels, collectives, and promoter crews.', status: 'planned' },
    ],
  },

  {
    id: 'seed-aftermath',
    slug: 'aftermath-events',
    title: 'AFTERMATH EVENTS',
    shortDesc: 'Festival infrastructure platform covering event management, ticketing, and promotion systems.',
    status: 'active',
    category: 'event',
    url: null,
    color: '#EC4899',
    order: 7,
    tags: ['Events', 'Ticketing', 'Festival'],
    techStack: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],

    summary:
      'Aftermath Events is an operational platform built for a festival and event promotion brand. It handles the full event lifecycle — from promotion and ticket sales through to on-the-door operations — in a single system.',

    problem:
      'The organisation was running events across multiple disconnected tools: a generic ticketing platform, separate promotion channels, and manual coordination for door staff. Each event required rebuilding the same setup with no continuity between them.',

    solution:
      'A purpose-built event management system with a promoter backend for creating and managing events, a public-facing event listing and ticket purchase flow, and door operations tooling that integrates directly with the ticketing data.',

    architecture:
      'React frontend for the public site and client portals. Promoter admin is a separate authenticated context. Stripe handles payments and ticket issuance. Check-in integrates with the CANISCAN scanner infrastructure.',

    features: [
      { title: 'Event management', desc: 'Create and manage events, lineups, schedules, and venue details from a central admin.' },
      { title: 'Ticket sales', desc: 'Public ticket purchase flow with Stripe integration and QR ticket delivery.' },
      { title: 'Promotion tooling', desc: 'Event listing pages, shareable assets, and promotional workflow management.' },
      { title: 'Door operations', desc: 'Check-in infrastructure via CANISCAN with real-time attendance tracking.' },
    ],

    challenges: [
      {
        title: 'Event reusability',
        desc: 'Each event shares the same operational structure. Built a template system so promoters can clone previous events rather than rebuilding from scratch.',
      },
    ],

    gallery: [],
    roadmap: [
      { title: 'Lineup management', desc: 'Artist booking workflow with contracts and schedule management.', status: 'planned' },
    ],
  },

  {
    id: 'seed-chookshed',
    slug: 'chookshed-studios',
    title: 'CHOOKSHED STUDIOS',
    shortDesc: 'Photography studio management platform covering bookings, client galleries, proofing, and digital product delivery.',
    status: 'active',
    category: 'studio',
    url: 'https://chookshed.au',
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
];