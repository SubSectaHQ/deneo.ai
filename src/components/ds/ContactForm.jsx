/**
 * DS: ContactForm — Terminal-style multi-step form components.
 *
 * Exports:
 *   TerminalShell      — outer chrome (traffic lights, title bar, status)
 *   TerminalPrompt     — a completed/active prompt line
 *   TerminalTextInput  — inline text input
 *   TerminalSelect     — option selection list
 *   TerminalSuccess    — success confirmation state
 *
 * All components share the DENEO.AI terminal aesthetic:
 *   font-mono, electric-blue prompts, cyan dollar sign, green confirms.
 *
 * States: idle, active (current step), completed (past step), submitting, success
 * Mobile: full-width, same terminal chrome
 * Animation: step transitions via AnimatePresence + fadeUp
 * Spacing: p-6 inner, py-3 border-b header
 */

import { motion, AnimatePresence } from 'framer-motion';

// ── Shell ─────────────────────────────────────────────────────────────────────
export function TerminalShell({ title = 'DENEO.AI — TERMINAL', statusSlot, children }) {
  return (
    <div className="rounded-xl border border-[rgba(59,130,246,0.2)] bg-[#070B18] overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.4)]">
      {/* Header bar */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-[rgba(59,130,246,0.1)] bg-[#0D1526]">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/60" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/60" />
          </div>
          <span className="font-mono text-[10px] text-[#475569] tracking-widest ml-2">{title}</span>
        </div>
        {statusSlot}
      </div>

      {/* Body */}
      <div className="p-6 min-h-[420px] flex flex-col">
        {children}
      </div>
    </div>
  );
}

// ── Completed prompt line ─────────────────────────────────────────────────────
export function TerminalPrompt({ prompt, answer }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-1"
    >
      <div className="flex items-center gap-2 font-mono text-[11px] text-[#475569]">
        <span className="text-[#3B82F6]">›</span>
        <span className="tracking-widest">{prompt}</span>
      </div>
      <div className="flex items-center gap-2 font-mono text-sm text-[#94A3B8] ml-4">
        <span className="text-[#00D4FF]">$</span>
        <span>{answer}</span>
        <span className="text-emerald-400 ml-1 text-[10px]">✓</span>
      </div>
    </motion.div>
  );
}

// ── Active text input ─────────────────────────────────────────────────────────
export function TerminalTextInput({
  value,
  onChange,
  onSubmit,
  placeholder = '',
  multiline = false,
  autoFocus = false,
}) {
  const handleKey = (e) => {
    if (!multiline && e.key === 'Enter') { e.preventDefault(); onSubmit?.(); }
    if (multiline && e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); onSubmit?.(); }
  };

  const sharedClass = [
    'w-full bg-transparent font-mono text-sm text-white',
    'placeholder-[#334155] outline-none resize-none',
    'border-b border-[rgba(59,130,246,0.15)] pb-1',
    'focus:border-[rgba(0,212,255,0.4)] transition-colors duration-200',
  ].join(' ');

  return multiline ? (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={handleKey}
      placeholder={placeholder}
      autoFocus={autoFocus}
      rows={4}
      className={sharedClass}
    />
  ) : (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={handleKey}
      placeholder={placeholder}
      autoFocus={autoFocus}
      className={sharedClass}
    />
  );
}

// ── Select option list ────────────────────────────────────────────────────────
export function TerminalSelect({ options, onSelect }) {
  return (
    <div className="space-y-2 ml-4">
      {options.map((opt, i) => (
        <button
          key={opt.value}
          onClick={() => onSelect(opt.value)}
          className="block w-full text-left px-3 py-2 rounded-lg font-mono text-sm text-[#94A3B8]
                     border border-[rgba(59,130,246,0.1)]
                     hover:border-[rgba(0,212,255,0.3)] hover:text-white
                     transition-all duration-200"
        >
          <span className="text-[#475569] mr-2">[{i + 1}]</span>
          {opt.label}
        </button>
      ))}
    </div>
  );
}

// ── Success state ─────────────────────────────────────────────────────────────
export function TerminalSuccess({ inquiryId }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex-1 flex flex-col items-center justify-center text-center py-12"
    >
      <div className="w-12 h-12 rounded-full border border-emerald-400/30 bg-emerald-400/10 flex items-center justify-center mb-6">
        <span className="text-emerald-400 text-lg">✓</span>
      </div>
      <div className="font-mono text-emerald-400 text-sm tracking-widest mb-2">
        CONNECTION ESTABLISHED
      </div>
      <div className="font-mono text-[#475569] text-xs tracking-wider">
        Deneo will respond within 24h
      </div>
      {inquiryId && (
        <div className="mt-8 font-mono text-[11px] text-[#475569] tracking-widest">
          INQUIRY ID: {inquiryId}
        </div>
      )}
    </motion.div>
  );
}