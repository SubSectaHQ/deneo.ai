/**
 * DS: StatusBadge
 *
 * Purpose: Pill badge indicating a system or project's operational status.
 *
 * Variants (status values):
 *   live      — green pulse, "LIVE"
 *   active    — amber pulse, "ACTIVE"
 *   concept   — amber, "CONCEPT"
 *   internal  — purple, "INTERNAL"
 *   offline   — red, "OFFLINE"
 *   archived  — slate, "ARCHIVED"
 *
 * Size: sm (default) | lg
 * States: static — no hover behaviour
 * Mobile: inline, same as desktop
 * Animation: dot pulses via animate-pulse-glow
 * Spacing: px-2.5 py-1
 * Typography: font-mono text-[10px] tracking-widest font-medium
 */

const CONFIG = {
  live:     { dot: 'bg-emerald-400',   text: 'text-emerald-400',  border: 'border-emerald-400/20', label: 'LIVE'     },
  active:   { dot: 'bg-amber-400',     text: 'text-amber-400',    border: 'border-amber-400/20',   label: 'ACTIVE'   },
  concept:  { dot: 'bg-amber-400',     text: 'text-amber-400',    border: 'border-amber-400/20',   label: 'CONCEPT'  },
  internal: { dot: 'bg-purple-400',    text: 'text-purple-400',   border: 'border-purple-400/20',  label: 'INTERNAL' },
  offline:  { dot: 'bg-red-400',       text: 'text-red-400',      border: 'border-red-400/20',     label: 'OFFLINE'  },
  archived: { dot: 'bg-slate-400',     text: 'text-slate-400',    border: 'border-slate-400/20',   label: 'ARCHIVED' },
};

export default function StatusBadge({ status = 'concept', label = '', size = 'sm' }) {
  const c = CONFIG[status] || CONFIG.concept;
  const sizeClass = size === 'lg' ? 'px-3 py-1.5 text-[11px] gap-2' : 'px-2.5 py-1 text-[10px] gap-1.5';

  return (
    <span
      className={`inline-flex items-center rounded-full border ${c.border} font-mono tracking-widest font-medium ${c.text} ${sizeClass}`}
    >
      <span className={`rounded-full flex-shrink-0 animate-pulse-glow ${c.dot} ${size === 'lg' ? 'w-2 h-2' : 'w-1.5 h-1.5'}`} />
      {label || c.label}
    </span>
  );
}