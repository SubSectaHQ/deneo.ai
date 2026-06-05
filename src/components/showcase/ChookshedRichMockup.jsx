import { motion } from 'framer-motion';

export default function ChookshedRichMockup() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="w-full h-full flex flex-col overflow-hidden"
      style={{ background: '#1a1208' }}
    >
      {/* Top control deck bar */}
      <div className="flex items-center gap-2 px-3 py-2 border-b border-amber-900/40 flex-shrink-0" style={{ background: '#111008' }}>
        <div className="w-5 h-5 rounded flex items-center justify-center flex-shrink-0" style={{ background: '#c4831a' }}>
          <span className="text-[8px] font-black text-white">🐔</span>
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[8px] font-black text-amber-300 tracking-wide leading-none">BUSINESS CONTROL DECK</p>
          <p className="text-[7px] text-amber-700 mt-0.5 truncate">Leads, quotes, invoices, schedule, fulfilment</p>
        </div>
        <div className="text-[7px] bg-red-500/80 text-white px-1.5 py-0.5 rounded font-mono flex-shrink-0">1 FOLLOW-UP</div>
      </div>

      {/* Metric strip */}
      <div className="flex gap-1 px-2 py-1.5 border-b border-amber-900/30 flex-shrink-0" style={{ background: '#0f0c06' }}>
        {[
          { label: 'OPEN LEADS', val: '1 active', accent: '#f59e0b' },
          { label: 'COLLECTABLE', val: '$428.00', accent: '#22c55e' },
          { label: 'OVERDUE', val: '0 invoices', accent: '#94a3b8' },
          { label: 'FULFILMENT', val: '2 orders', accent: '#f97316' },
        ].map((m, i) => (
          <div key={i} className="flex-1 rounded px-1.5 py-1 border border-amber-900/30" style={{ background: '#1a1208' }}>
            <p className="text-[6px] font-mono tracking-wide" style={{ color: '#78716c' }}>{m.label}</p>
            <p className="text-[8px] font-black mt-0.5" style={{ color: m.accent }}>{m.val}</p>
          </div>
        ))}
      </div>

      {/* Body: sidebar + main */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div className="flex flex-col w-[90px] border-r border-amber-900/30 flex-shrink-0 overflow-hidden" style={{ background: '#0f0c06' }}>
          <div className="px-2 py-2 border-b border-amber-900/20">
            <p className="text-[7px] font-mono text-amber-800 tracking-widest">COMMAND CENTRE</p>
          </div>
          <div className="flex-1 p-1.5 space-y-0.5 overflow-hidden">
            {[
              { label: 'Dashboard', active: false },
              { label: 'Calendar', active: false },
              { label: 'Portfolio', active: false },
              { label: 'Galleries', active: false },
              { label: 'Orders', active: false },
              { label: 'Clients', active: false },
              { label: 'Products', active: false },
              { label: 'Media', active: true },
            ].map((item, i) => (
              <div
                key={i}
                className={`px-2 py-1 rounded text-[8px] font-mono ${item.active ? 'text-amber-300' : 'text-amber-800'}`}
                style={{ background: item.active ? 'rgba(245,158,11,0.12)' : 'transparent' }}
              >
                {item.label}
              </div>
            ))}
          </div>
          <div className="px-2 py-2 border-t border-amber-900/20">
            <p className="text-[7px] text-amber-900">chookshed.au</p>
          </div>
        </div>

        {/* Main content — media library */}
        <div className="flex-1 overflow-hidden p-2.5 flex flex-col gap-2">
          <div>
            <p className="text-[11px] font-black text-white">Media Library</p>
            <p className="text-[8px] text-amber-800 font-mono">35 assets</p>
          </div>

          {/* Photo grid */}
          <div className="grid grid-cols-4 gap-1 flex-1 overflow-hidden">
            {[
              { bg: 'from-slate-600 to-slate-800', label: 'Motorsport' },
              { bg: 'from-red-900 to-slate-800', label: 'Portrait' },
              { bg: 'from-blue-900 to-slate-800', label: 'Editorial' },
              { bg: 'from-amber-900 to-slate-800', label: 'Chrome' },
              { bg: 'from-green-900 to-slate-800', label: 'Street' },
              { bg: 'from-indigo-900 to-slate-800', label: 'Brand' },
              { bg: 'from-rose-900 to-slate-800', label: 'Auto' },
              { bg: 'from-cyan-900 to-slate-800', label: 'Track' },
            ].map((item, i) => (
              <div
                key={i}
                className={`rounded aspect-square bg-gradient-to-br ${item.bg} border border-amber-900/20 flex items-end justify-start p-1 overflow-hidden`}
              >
                <span className="text-[6px] text-white/50 font-mono">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}