const STATUS_STYLES = {
  new: 'border-blue-400/25 bg-blue-400/10 text-blue-200',
  read: 'border-amber-400/25 bg-amber-400/10 text-amber-200',
  responded: 'border-emerald-400/25 bg-emerald-400/10 text-emerald-200',
  draft: 'border-slate-400/20 bg-slate-400/10 text-slate-200',
  sent: 'border-amber-400/25 bg-amber-400/10 text-amber-200',
  paid: 'border-emerald-400/25 bg-emerald-400/10 text-emerald-200',
  overdue: 'border-rose-400/25 bg-rose-400/10 text-rose-200',
  cancelled: 'border-slate-400/20 bg-slate-400/10 text-slate-300',
  lead: 'border-cyan-400/25 bg-cyan-400/10 text-cyan-200',
  active: 'border-emerald-400/25 bg-emerald-400/10 text-emerald-200',
  completed: 'border-blue-400/25 bg-blue-400/10 text-blue-200',
  inactive: 'border-slate-400/20 bg-slate-400/10 text-slate-300',
};

export default function AdminStatusPill({ status = 'unknown', className = '' }) {
  const normalized = String(status || 'unknown').toLowerCase();
  const label = normalized.replace(/_/g, ' ');
  const style = STATUS_STYLES[normalized] || 'border-cyan-400/20 bg-cyan-400/10 text-cyan-200';

  return (
    <span
      className={`inline-flex items-center gap-2 border px-2.5 py-1 font-mono text-[10px] font-black uppercase tracking-[0.16em] ${style} ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {label}
    </span>
  );
}
