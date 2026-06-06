/**
 * ProjectPager — previous / next navigation between case studies so visitors
 * keep browsing the portfolio. Ordered by the project `order` field, wrapping
 * around so there's always a previous and a next.
 */

import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SEED_PROJECTS } from '@/lib/projectSeedData';

export default function ProjectPager({ slug }) {
  const ordered = [...SEED_PROJECTS].sort((a, b) => (a.order || 0) - (b.order || 0));
  const idx = ordered.findIndex((p) => p.slug === slug);
  if (idx === -1 || ordered.length < 2) return null;

  const prev = ordered[(idx - 1 + ordered.length) % ordered.length];
  const next = ordered[(idx + 1) % ordered.length];

  return (
    <nav
      aria-label="More projects"
      className="mx-auto grid max-w-5xl gap-4 border-t border-white/[0.06] px-6 py-12 sm:grid-cols-2 md:px-12"
    >
      <Link
        to={`/systems/${prev.slug}`}
        className="group flex flex-col gap-2 rounded-xl border border-white/[0.06] bg-white/[0.02] p-5 transition-colors hover:border-cyan-400/30 hover:bg-cyan-400/[0.04]"
      >
        <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#475569]">
          <ArrowLeft className="h-3 w-3 transition-transform group-hover:-translate-x-0.5" />
          Previous
        </span>
        <span className="text-lg font-black tracking-tight text-white transition-colors group-hover:text-cyan-300">
          {prev.title}
        </span>
      </Link>

      <Link
        to={`/systems/${next.slug}`}
        className="group flex flex-col items-end gap-2 rounded-xl border border-white/[0.06] bg-white/[0.02] p-5 text-right transition-colors hover:border-cyan-400/30 hover:bg-cyan-400/[0.04]"
      >
        <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#475569]">
          Next
          <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
        </span>
        <span className="text-lg font-black tracking-tight text-white transition-colors group-hover:text-cyan-300">
          {next.title}
        </span>
      </Link>
    </nav>
  );
}
