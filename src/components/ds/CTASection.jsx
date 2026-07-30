import { useEffect } from 'react';
import ClosingBlock from '@/components/sections/PremiumCTASection';

/**
 * DS: CTASection — kept only as an alias.
 *
 * This file used to be a second, independent call-to-action: a centred column with
 * a scroll-triggered fade-up, a blue divider rule and a gradient-filled DS Button
 * with a glow. Two CTA components meant two sets of copy, and the one that read
 * most obviously machine-authored ("Have a project worth building?") lived in the
 * one nobody was maintaining.
 *
 * There is now one closing block, in components/sections. This wrapper stays so
 * that any existing import keeps compiling and renders the correct thing, and it
 * accepts no copy: the block states availability derived from the roadmap data,
 * so a hard-typed heading passed in from a caller would be a claim nothing checks.
 */

const LEGACY_PROPS = [
  'heading', 'sub', 'primaryLabel', 'primaryTo', 'secondaryLabel', 'secondaryTo',
  'borderTop', 'variant',
];

export default function CTASection(props) {
  useEffect(() => {
    if (!import.meta.env.DEV) return;
    const passed = LEGACY_PROPS.filter((k) => props[k] !== undefined);
    if (passed.length > 0) {
      console.warn(
        `<CTASection> ignores ${passed.join(', ')} — the closing block derives its own copy. ` +
        'Import @/components/sections/PremiumCTASection directly.',
      );
    }
  });

  return <ClosingBlock projects={props.projects} />;
}
