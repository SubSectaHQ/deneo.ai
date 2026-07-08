const STATUS_STYLES = {
  new: 'border-blue-400/30 bg-blue-400/15 text-blue-200',
  read: 'border-amber-400/30 bg-amber-400/15 text-amber-200',
  responded: 'border-emerald-400/30 bg-emerald-400/15 text-emerald-200',
  draft: 'border-violet-400/30 bg-violet-400/15 text-violet-200',
  sent: 'border-amber-400/30 bg-amber-400/15 text-amber-200',
  paid: 'border-emerald-400/30 bg-emerald-400/15 text-emerald-200',
  overdue: 'border-rose-400/30 bg-rose-400/15 text-rose-200',
  cancelled: 'border-pink-400/30 bg-pink-400/15 text-pink-200',
  lead: 'border-cyan-400/30 bg-cyan-400/15 text-cyan-200',
  active: 'border-emerald-400/30 bg-emerald-400/15 text-emerald-200',
  completed: 'border-blue-400/30 bg-blue-400/15 text-blue-200',
  inactive: 'border-teal-400/30 bg-teal-400/15 text-teal-200',
};

export default function AdminStatusPill({ status = 'unknown', className = '' }) {
  const normalized = String(status || 'unknown').toLowerCase();
  const label = normalized.replace(/_/g, ' ');
  const style = STATUS_STYLES[normalized] || 'border-cyan-400/30 bg-cyan-400/15 text-cyan-200';

  return (
    <span
      className={`inline-flex items-center gap-2 border px-2.5 py-1 font-mono text-[10px] font-black uppercase tracking-[0.16em] ${style} ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {label}
    </span>
  );
}
