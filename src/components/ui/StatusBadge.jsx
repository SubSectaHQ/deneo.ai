export default function StatusBadge({ status }) {
  const config = {
    live: {
      dot: 'bg-emerald-400',
      text: 'text-emerald-400',
      border: 'border-emerald-400/20',
      bg: 'bg-emerald-400/8',
      label: 'LIVE',
    },
    concept: {
      dot: 'bg-amber-400',
      text: 'text-amber-400',
      border: 'border-amber-400/20',
      bg: 'bg-amber-400/8',
      label: 'CONCEPT',
    },
  };

  const c = config[status] || config.concept;

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border ${c.border} font-mono text-[10px] tracking-widest font-medium ${c.text}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${c.dot} animate-pulse-glow`} />
      {c.label}
    </span>
  );
}