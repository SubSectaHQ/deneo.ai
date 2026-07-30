import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { seedProjects } from '@/lib/content';
import { liveHost, NO_PUBLIC_URL } from '@/lib/derive';

/**
 * Previous / next record. The behaviour was already right — ordered by the
 * `order` field and wrapping at both ends so a reader is never handed a dead end —
 * so this is a restyle, not a rewrite.
 *
 * Each cell states the destination's category and live host as well as its title,
 * because those are the two fields that differ between records and they are what
 * makes the choice of where to go next an informed one.
 *
 * The signal rule under the title is drawn by .rule-in, and the arrow translates.
 * Both respond to focus identically to hover, so a keyboard reader gets the
 * interaction rather than a description of it.
 */
function PagerCell({ project, direction }) {
  const back = direction === 'prev';
  const host = liveHost(project);
  const Arrow = back ? ArrowLeft : ArrowRight;

  return (
    <Link
      to={`/systems/${project.slug}`}
      className={`group block py-8 md:py-10 ${back ? 'md:pr-10' : 'md:pl-10 md:text-right'}`}
    >
      <span
        className={`folio inline-flex items-center gap-2 ${back ? '' : 'md:flex-row-reverse'}`}
      >
        <Arrow
          aria-hidden="true"
          className={`h-3 w-3 transition-transform duration-200 ease-register ${
            back
              ? 'group-hover:-translate-x-1 group-focus-visible:-translate-x-1'
              : 'group-hover:translate-x-1 group-focus-visible:translate-x-1'
          }`}
        />
        {back ? 'Previous record' : 'Next record'}
      </span>

      <span
        className="mt-4 block transition-colors duration-300 ease-register"
        style={{
          fontSize: 'clamp(1.375rem, 3vw, 2rem)',
          lineHeight: 1.05,
          letterSpacing: '-0.03em',
          fontVariationSettings: "'wdth' 105, 'wght' 650",
          color: 'var(--ink)',
        }}
      >
        <span className="rule-in pb-1">{project.title}</span>
      </span>

      <span className="folio mt-3 block">
        {[project.category, host ?? NO_PUBLIC_URL].filter(Boolean).join(' · ')}
      </span>
    </Link>
  );
}

export default function ProjectPager({ slug, projects }) {
  const ordered = projects?.length ? projects : seedProjects();
  const idx = ordered.findIndex((p) => p.slug === slug);
  if (idx === -1 || ordered.length < 2) return null;

  const prev = ordered[(idx - 1 + ordered.length) % ordered.length];
  const next = ordered[(idx + 1) % ordered.length];

  return (
    <nav aria-label="Other records" className="register-section">
      <div className="shell grid md:grid-cols-2">
        {/* Plain Tailwind border utilities here rather than .rule-b: the divider
            has to turn off at md and become a vertical rule, and a custom
            single-purpose utility cannot be unset by a responsive variant. */}
        <div className="border-b border-rule md:border-b-0 md:border-r">
          <PagerCell project={prev} direction="prev" />
        </div>
        <PagerCell project={next} direction="next" />
      </div>
    </nav>
  );
}
