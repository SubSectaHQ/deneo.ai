/**
 * DS: HeroLayout
 *
 * Purpose: Full-screen hero section shell with consistent padding,
 *          background, and slot layout. Import this instead of manually
 *          recreating the hero scaffold on each page.
 *
 * Slots:
 *   children  — main content (heading, CTAs, etc.)
 *   bottom    — optional bottom-aligned element (scroll hint, etc.)
 *
 * Variants:
 *   default   — min-h-screen, centered content column
 *   compact   — min-h-[60vh] for secondary page heroes
 *
 * Animation: none (children animate themselves)
 * Spacing: pt-24 pb-20 px-6 (accounts for navbar)
 * Mobile: px-4, reduced pt
 */

import AuroraBackground from '../hero/AuroraBackground';

export default function HeroLayout({
  children,
  bottom,
  variant = 'default',
  className = '',
}) {
  const minH = variant === 'compact' ? 'min-h-[60vh]' : 'min-h-screen';

  return (
    <section
      className={`relative ${minH} flex flex-col items-center justify-center px-6 pt-24 pb-20 overflow-hidden ${className}`}
    >
      <AuroraBackground />

      <div className="relative z-10 max-w-5xl mx-auto w-full">
        {children}
      </div>

      {bottom && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
          {bottom}
        </div>
      )}
    </section>
  );
}