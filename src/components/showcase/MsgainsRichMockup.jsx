import { motion } from 'framer-motion';

export default function MsgainsRichMockup() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="w-full h-full flex flex-col overflow-hidden"
      style={{ background: '#0a0a0a' }}
    >
      {/* Top nav bar */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-pink-900/30 flex-shrink-0" style={{ background: '#0f0f0f' }}>
        <div className="flex items-center gap-1.5">
          <div className="w-5 h-5 rounded flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #ec4899, #8b5cf6)' }}>
            <span className="text-[8px] font-black text-white">M</span>
          </div>
          <span className="text-[9px] font-black text-white tracking-wider">MSGAINS</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-[7px] font-mono text-pink-400 bg-pink-500/20 px-1.5 py-0.5 rounded">ADMIN</span>
          <span className="text-[7px] font-mono text-purple-300 bg-purple-500/20 px-1.5 py-0.5 rounded">COACHING</span>
        </div>
      </div>

      {/* Body: sidebar + main */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div className="flex flex-col w-[88px] border-r flex-shrink-0 overflow-hidden" style={{ background: '#0d0d0d', borderColor: 'rgba(236,72,153,0.15)' }}>
          <div className="flex-1 p-1.5 space-y-0.5 overflow-hidden pt-2">
            {[
              { label: 'TODAY', active: false },
              { label: 'PORTAL', active: false },
              { label: 'DASHBOARD', active: false },
              { label: 'PROGRAMS', active: false },
              { label: 'COACHING', active: true },
              { label: 'ANALYTICS', active: false },
              { label: 'NUTRITION', active: false },
              { label: 'SCHEDULE', active: false },
            ].map((item, i) => (
              <div
                key={i}
                className="px-2 py-1 rounded text-[7px] font-mono tracking-wide"
                style={{
                  color: item.active ? '#f9a8d4' : '#4b4b4b',
                  background: item.active ? 'rgba(236,72,153,0.15)' : 'transparent',
                  borderLeft: item.active ? '2px solid #ec4899' : '2px solid transparent',
                }}
              >
                {item.label}
              </div>
            ))}
          </div>
          <div className="px-2 py-2 border-t" style={{ borderColor: 'rgba(236,72,153,0.15)' }}>
            <p className="text-[6px] font-mono text-pink-900">deneop24@gmail.com</p>
            <p className="text-[6px] text-pink-900">MS GAINS PLATFORM</p>
          </div>
        </div>

        {/* Main content — coaching view */}
        <div className="flex-1 overflow-hidden p-3 flex flex-col gap-2">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[11px] font-black text-white">Coaching</p>
              <div className="flex items-center gap-1 mt-0.5">
                <div className="w-1.5 h-1.5 rounded-full bg-pink-500" />
                <p className="text-[7px] font-mono text-pink-400">ACTIVE CONFIGURATION</p>
              </div>
            </div>
            <span className="text-[7px] bg-green-500/20 text-green-400 border border-green-500/30 px-1.5 py-0.5 rounded font-mono">ACTIVE</span>
          </div>

          {/* Active plan card */}
          <div className="rounded-lg p-2.5 border" style={{ background: '#141414', borderColor: 'rgba(236,72,153,0.25)' }}>
            <p className="text-[9px] font-black text-white">Online Personal Training</p>
            <p className="text-[7px] text-slate-500 mt-0.5">Personalised program with progress tracking</p>
            <div className="grid grid-cols-3 gap-1 mt-2">
              {[
                { label: 'RATE', val: '$60/wk', color: '#ec4899' },
                { label: 'COMMENCED', val: '27 APR', color: '#a78bfa' },
                { label: 'EXPIRY', val: '27 APR 27', color: '#94a3b8' },
              ].map((stat, i) => (
                <div key={i} className="rounded p-1.5" style={{ background: '#1a1a1a' }}>
                  <p className="text-[6px] font-mono text-slate-600">{stat.label}</p>
                  <p className="text-[8px] font-black mt-0.5" style={{ color: stat.color }}>{stat.val}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Progress snapshot */}
          <div className="rounded-lg p-2 border" style={{ background: '#141414', borderColor: 'rgba(168,139,250,0.2)' }}>
            <p className="text-[7px] font-mono text-purple-400 tracking-wide mb-1.5">COACHING PROGRESS SNAPSHOT</p>
            <div className="grid grid-cols-4 gap-1">
              {[
                { label: 'Performance', val: '37', sub: 'sets logged', color: '#ec4899' },
                { label: 'Body', val: '0', sub: 'photos', color: '#a78bfa' },
                { label: 'Habits', val: '1', sub: 'check-ins', color: '#10b981' },
                { label: 'Wins', val: '0', sub: 'published', color: '#f59e0b' },
              ].map((item, i) => (
                <div key={i} className="rounded p-1 text-center" style={{ background: '#1a1a1a', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <p className="text-[6px] text-slate-600 font-mono truncate">{item.label}</p>
                  <p className="text-[10px] font-black mt-0.5" style={{ color: item.color }}>{item.val}</p>
                  <p className="text-[6px] text-slate-600">{item.sub}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Check-in row */}
          <div className="flex items-center justify-between rounded px-2.5 py-2 border" style={{ background: '#141414', borderColor: 'rgba(236,72,153,0.2)' }}>
            <div>
              <p className="text-[8px] font-black text-white">CHECK-IN</p>
              <p className="text-[7px] font-mono text-slate-500">LAST: 8 MAY 2026</p>
            </div>
            <div className="px-2 py-1 rounded text-[7px] font-black text-white" style={{ background: 'linear-gradient(135deg, #ec4899, #8b5cf6)' }}>
              NEW CHECK-IN
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}