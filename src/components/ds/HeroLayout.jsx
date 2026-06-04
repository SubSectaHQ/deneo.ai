/**
 * DS: HeroLayout
 * Simple full-screen hero shell with consistent padding.
 */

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
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />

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