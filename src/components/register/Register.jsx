import { useCallback, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Shot from '@/components/ui/Shot';
import { heroShot } from '@/lib/projectShots';
import { liveHost } from '@/lib/derive';

/**
 * THE REGISTER — the site's signature interaction and its primary navigation.
 *
 * A ruled index of the real systems. The row you are pointing at or focused on
 * physically sets itself in a wider, heavier cut of Archivo by interpolating the
 * font's `wdth` and `wght` axes, while the matching screenshot swaps into the
 * mount alongside. It reads like watching a line get set in metal.
 *
 * Why it holds up:
 * - It is a list of links, so it works with no JavaScript state at all for
 *   navigation, and Tab moves through it in document order.
 * - Focus drives exactly the same visual state as hover, so a keyboard user
 *   gets the interaction rather than a description of it.
 * - The axis interpolation is a CSS transition on font-variation-settings, so
 *   the global prefers-reduced-motion rule flattens it to an instant state
 *   change without any JS branching.
 * - The mount is aria-hidden: it is a redundant visual echo of the row label,
 *   and announcing a screenshot swap on every focus move would be noise.
 */

/**
 * Deliberately no status glyph. All seven projects carry status 'active', so a
 * status column renders the same word seven times and tells a visitor nothing.
 * Category and live hostname both vary, so those are what the row states.
 * derive.test.mjs fails if status ever becomes meaningful, which is the signal
 * to reinstate it.
 */
function RegisterRow({ project, index, isActive, onActivate }) {
  const shot = heroShot(project.slug);
  const host = liveHost(project);

  return (
    <Link
      to={`/systems/${project.slug}`}
      onMouseEnter={() => onActivate(index)}
      onFocus={() => onActivate(index)}
      className="group relative block rule-b"
      aria-label={`${project.title} — ${host ?? 'not publicly deployed'}`}
    >
      {/* The signal rule that draws across the row. Transform-based so it
          composites on the GPU and never triggers layout. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left bg-signal transition-transform duration-300 ease-register"
        style={{ transform: `scaleX(${isActive ? 1 : 0})` }}
      />

      <div className="flex items-baseline gap-4 py-5 md:gap-8 md:py-7">
        <span className="folio w-8 shrink-0 pt-1 md:w-12" style={isActive ? { color: 'var(--signal)' } : undefined}>
          {String(index + 1).padStart(2, '0')}
        </span>

        <span className="min-w-0 flex-1">
          <span
            className="block truncate transition-[font-variation-settings,color] duration-[350ms] ease-register"
            style={{
              fontSize: 'clamp(1.5rem, 4.2vw, 3.25rem)',
              lineHeight: 1,
              letterSpacing: '-0.03em',
              color: isActive ? 'var(--ink)' : 'var(--ink-3)',
              fontVariationSettings: isActive
                ? "'wdth' 118, 'wght' 700"
                : "'wdth' 78, 'wght' 500",
            }}
          >
            {project.title}
          </span>

          {/* The one-liner is present at all times on small screens, where there
              is no room for a preview mount to carry the context. */}
          <span className="mt-2 block max-w-xl text-[0.8125rem] leading-snug text-ink-3 md:hidden">
            {project.shortDesc}
          </span>
        </span>

        <span className="folio hidden shrink-0 pt-1 lg:block">{project.category}</span>

        <span className="folio shrink-0 pt-1 text-right" style={isActive ? { color: 'var(--ink-2)' } : undefined}>
          {host ?? <span className="opacity-50">not public</span>}
        </span>
      </div>

      {/* Mobile: the screenshot rides inside the active row, since there is no
          side mount to swap. */}
      {shot && (
        <div
          className={`mount overflow-hidden transition-all duration-300 ease-register md:hidden ${
            isActive ? 'mb-5 max-h-56 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <Shot name={shot.name} alt={`${project.title} — ${shot.caption}`} className="h-56 w-full object-cover" />
        </div>
      )}
    </Link>
  );
}

export default function Register({ projects = [], heading = 'Selected systems' }) {
  const [active, setActive] = useState(0);
  const frame = useRef(0);

  // Pointer moves across a tall list fire fast. Coalescing to one state write
  // per frame keeps the axis interpolation smooth on a trackpad.
  const onActivate = useCallback((i) => {
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => setActive(i));
  }, []);

  if (projects.length === 0) return null;

  const current = projects[Math.min(active, projects.length - 1)];
  const currentShot = heroShot(current.slug);

  return (
    <section className="register-section" aria-labelledby="register-heading">
      <div className="shell py-16 md:py-24">
        <div className="flex items-baseline justify-between gap-6 pb-10 md:pb-14">
          <h2 id="register-heading" className="display-section">{heading}</h2>
          <span className="folio shrink-0">{String(projects.length).padStart(2, '0')} entries</span>
        </div>

        <div className="grid gap-12 lg:grid-cols-[1fr_22rem] lg:gap-16">
          {/* The register itself. */}
          <div className="rule-t" onMouseLeave={() => onActivate(0)}>
            {projects.map((p, i) => (
              <RegisterRow
                key={p.slug}
                project={p}
                index={i}
                isActive={i === active}
                onActivate={onActivate}
              />
            ))}
          </div>

          {/* The mount. Sticky, so it stays beside whichever row you are on. */}
          <aside aria-hidden="true" className="hidden lg:block">
            <div className="sticky top-24">
              <div className="mount aspect-[4/3] overflow-hidden">
                {currentShot ? (
                  <Shot
                    key={currentShot.name}
                    name={currentShot.name}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="ruled flex h-full items-center justify-center">
                    <span className="folio">No screenshot on file</span>
                  </div>
                )}
              </div>
              <p className="mt-4 text-[0.8125rem] leading-snug text-ink-2">{current.shortDesc}</p>
              <p className="folio mt-4">
                {(current.techStack ?? []).slice(0, 4).join(' · ')}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
