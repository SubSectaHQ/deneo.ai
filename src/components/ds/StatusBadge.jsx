/**
 * StatusBadge — a two-state marker for ROADMAP ITEMS. Not for projects.
 *
 * This used to render project status, where it was a dead token: all seven
 * records carry status 'active', so the badge printed the same word seven times
 * down a page. A pill, a border, a colour and a pulsing dot were spent on zero
 * bits of information — and the pulse animated a box-shadow on every frame.
 *
 * Roadmap status does carry information: across the register it splits 12 planned
 * to 3 in progress, and within a record it separates work that is underway from
 * work that is only intended. That is the only thing this renders now. Passing a
 * project status is a mistake rather than a styling choice, so `state="active"`
 * returns null instead of quietly drawing a badge that says nothing.
 *
 * Filled signal square = in progress. Hollow square = planned. An unrecognised
 * state keeps its own label and the hollow marker rather than being folded into
 * 'planned' — the same policy as case-study/RoadmapList, which renders this
 * arrangement inline.
 */

const LABELS = {
  in_progress: 'In progress',
  planned: 'Planned',
  completed: 'Completed',
};

/** Project-level statuses. Rendering one of these would restore the dead token. */
const NOT_A_ROADMAP_STATE = new Set(['active', 'archived', 'concept', 'live', 'internal', 'offline']);

export default function StatusBadge({ state, className = '' }) {
  if (!state || NOT_A_ROADMAP_STATE.has(state)) return null;

  const inProgress = state === 'in_progress';
  const label = LABELS[state] ?? String(state).replace(/_/g, ' ');

  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span
        aria-hidden="true"
        className={`block h-2 w-2 shrink-0 ${inProgress ? 'bg-signal' : 'border border-rule-strong'}`}
      />
      <span className={`folio ${inProgress ? 'folio-signal' : ''}`}>{label}</span>
    </span>
  );
}
