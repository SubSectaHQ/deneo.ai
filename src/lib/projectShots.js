/**
 * Which screenshots belong to which project, in the order they should be shown.
 *
 * Keys are the filename stems in src/lib/shots.json (generated from the
 * optimised WebP set in public/shots). The first entry is the one used whenever
 * a single representative image is needed.
 */

export const PROJECT_SHOTS = {
  'ticketing-os': [
    { name: 'e3f8a3e70_image', caption: 'Event dashboard and ticket tiers' },
  ],
  'msgains': [
    { name: '398b1bc6e_msgains1', caption: 'Member dashboard' },
    { name: 'b458213d8_msgains2', caption: 'Programme builder' },
    { name: 'a4fe3b7a8_msgains3', caption: 'Session detail' },
    { name: '159e30f34_msgains4', caption: 'Exercise library' },
    { name: 'ca4e2cf8e_msgains5', caption: 'Progress tracking' },
    { name: '6bceb8263_msgains6', caption: 'Coach view' },
    { name: '7ad85a2eb_msgains7', caption: 'Scheduling' },
    { name: 'baded5adc_msgains8', caption: 'Nutrition log' },
    { name: '91753fdb0_msgains9', caption: 'Check-in history' },
    { name: 'f56d13186_msgains10', caption: 'Reporting' },
    { name: '8798f1923_msgains11', caption: 'Client roster' },
    { name: '0e8118ac1_msgains12', caption: 'Billing' },
    { name: '0475f5fae_msgains13', caption: 'Settings' },
  ],
  'chookshed-studios': [
    { name: '6d49a9d43_chookshed1', caption: 'Home' },
    { name: '37e7a296c_chookshed2', caption: 'Services' },
    { name: '477945adc_chookshed3', caption: 'Portfolio grid' },
    { name: '2dadee338_chookshed4', caption: 'Project detail' },
    { name: 'eca195aed_chookshed5', caption: 'About' },
    { name: '9cfe3be7c_chookshed6', caption: 'Studio' },
    { name: 'd7bda7247_chookshed7', caption: 'Contact' },
    { name: '7d7e8f841_chookshed8', caption: 'Footer' },
  ],
  'rugby-league-takeover': [
    { name: '428d42180_image', caption: 'Match centre' },
    { name: '2a506e391_image', caption: 'Fixtures and results' },
  ],
  'aftermath-events': [
    { name: 'c8d9e62aa_image', caption: 'Event landing page' },
  ],
};

/** The single representative screenshot for a project, or null. */
export const heroShot = (slug) => PROJECT_SHOTS[slug]?.[0] ?? null;

/** Whether a project has real screenshots (vs. a rendered UI mock). */
export const hasShots = (slug) => (PROJECT_SHOTS[slug]?.length ?? 0) > 0;

/** The logo mark, shared by the nav, footer and social card. */
export const LOGO_SHOT = '4be07ad1c_IMG_4693';
