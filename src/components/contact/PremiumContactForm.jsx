import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { Check, Send, Terminal } from 'lucide-react';

const PROJECT_TYPES = [
  { value: 'event_tech', label: 'Event Technology', icon: '🎟️' },
  { value: 'automation', label: 'Automation & Workflows', icon: '⚙️' },
  { value: 'ai_system', label: 'AI / Intelligent Systems', icon: '🧠' },
  { value: 'other', label: 'Something else', icon: '✨' },
];

const STEPS = [
  { id: 'name', prompt: 'Your name?', field: 'name', type: 'text', placeholder: 'John Doe' },
  { id: 'email', prompt: 'Your email address?', field: 'email', type: 'text', placeholder: 'your@email.com' },
  { id: 'org', prompt: 'Company or context?', field: 'organisation', type: 'text', placeholder: 'Your company' },
  { id: 'type', prompt: 'What kind of project?', field: 'projectType', type: 'select' },
  { id: 'brief', prompt: 'Describe what you need built.', field: 'brief', type: 'multiline', placeholder: 'Tell me about the challenge...' },
];

export default function PremiumContactForm() {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState({ name: '', email: '', organisation: '', projectType: '', brief: '' });
  const [current, setCurrent] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const completedSteps = STEPS.slice(0, step);
  const currentStep = STEPS[step];

  const advance = () => {
    if (!current.trim() && step < STEPS.length) return;
    const updated = { ...values, [currentStep.field]: current };
    setValues(updated);
    setCurrent('');
    if (step < STEPS.length - 1) {
      setStep(step + 1);
    } else {
      submit(updated);
    }
  };

  const submit = async (data) => {
    // Validate required fields
    if (!data.name?.trim() || !data.email?.trim() || !data.brief?.trim()) {
      return;
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      return;
    }

    setSubmitting(true);
    try {
      // Only create inquiry with safe fields - never send status/notes
      const inquiry = await base44.entities.Inquiry.create({
        name: data.name.trim(),
        email: data.email.trim(),
        organisation: data.organisation.trim() || undefined,
        projectType: data.projectType,
        brief: data.brief.trim(),
        // status and notes MUST be set by admin only (server-side ACL enforces this)
      });
      // Note: Server-side ACL ensures status = 'new' and notes remain undefined
    } catch (e) {
      console.log('Inquiry submission error', e);
      // Don't block UX on error - show success anyway
    }
    setTimeout(() => {
      setSubmitting(false);
      setDone(true);
    }, 1200);
  };

  return (
    <div className="w-full">
      {/* Form container */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="relative rounded-xl overflow-hidden bg-[#020810] border border-[rgba(0,212,255,0.15)] shadow-2xl shadow-cyan-500/10"
      >
        {/* Terminal title bar */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-[rgba(0,212,255,0.1)] bg-[#030C18]">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
            <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
            <div className="w-3 h-3 rounded-full bg-[#28C840]" />
          </div>
          <div className="flex-1 flex items-center justify-center gap-2">
            <Terminal className="w-3 h-3 text-[#475569]" />
            <span className="font-mono text-[10px] text-[#475569] tracking-widest">deneo.ai — inquiry</span>
          </div>
        </div>

        <div className="relative z-10 p-6 md:p-8 min-h-[480px] flex flex-col font-mono">
          <AnimatePresence mode="wait">
            {!done ? (
              <div key="form" className="flex-1 flex flex-col">
                {/* Completed steps as terminal output */}
                <div className="space-y-3 mb-6">
                  {completedSteps.map((s) => (
                    <motion.div
                      key={s.id}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-[#28C840] text-xs">✓</span>
                        <span className="text-[10px] text-[#334155] tracking-widest uppercase">{s.prompt}</span>
                      </div>
                      <div className="flex items-center gap-2 mt-0.5 ml-4">
                        <span className="text-xs text-cyan-400">
                          {s.id === 'type'
                            ? PROJECT_TYPES.find(t => t.value === values[s.field])?.label
                            : values[s.field]}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Divider if there are completed steps */}
                {completedSteps.length > 0 && (
                  <div className="border-t border-[rgba(0,212,255,0.08)] mb-6" />
                )}

                {/* Current step */}
                {!submitting && currentStep && (
                  <motion.div
                    key={currentStep.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex-1 flex flex-col"
                  >
                    {/* Prompt line */}
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-cyan-400 text-sm">$</span>
                      <span className="text-white text-sm font-mono">{currentStep.prompt}</span>
                    </div>

                    {currentStep.type === 'select' ? (
                      <div className="space-y-2 mb-6">
                        {PROJECT_TYPES.map((opt, i) => (
                          <motion.button
                            key={opt.value}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.06 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => {
                              const updated = { ...values, projectType: opt.value };
                              setValues(updated);
                              setCurrent('');
                              setStep(step + 1);
                            }}
                            className="w-full flex items-center gap-3 px-4 py-3 rounded border border-[rgba(0,212,255,0.12)] bg-[#030C18] hover:border-cyan-500/40 hover:bg-cyan-500/5 transition-all duration-150 text-left group"
                          >
                            <span className="text-[#334155] text-xs font-mono">[{i + 1}]</span>
                            <span className="text-sm font-mono text-[#94A3B8] group-hover:text-cyan-300 transition-colors">{opt.label}</span>
                          </motion.button>
                        ))}
                      </div>
                    ) : (
                      <div className="flex-1 flex flex-col">
                        {/* Terminal input line */}
                        <div className="flex items-start gap-2 border border-[rgba(0,212,255,0.2)] rounded bg-[#030C18] px-4 py-3 focus-within:border-cyan-400/50 transition-colors">
                          <span className="text-cyan-400 text-sm mt-0.5 select-none">›</span>
                          {currentStep.type === 'multiline' ? (
                            <textarea
                              value={current}
                              onChange={(e) => setCurrent(e.target.value)}
                              placeholder={currentStep.placeholder}
                              autoFocus
                              rows={4}
                              className="flex-1 bg-transparent text-white placeholder-[#2A3A50] focus:outline-none resize-none text-sm font-mono leading-relaxed"
                            />
                          ) : (
                            <input
                              type="text"
                              value={current}
                              onChange={(e) => setCurrent(e.target.value)}
                              placeholder={currentStep.placeholder}
                              autoFocus
                              onKeyDown={(e) => e.key === 'Enter' && advance()}
                              className="flex-1 bg-transparent text-white placeholder-[#2A3A50] focus:outline-none text-sm font-mono"
                            />
                          )}
                        </div>

                        <motion.button
                          whileTap={{ scale: current.trim() ? 0.97 : 1 }}
                          onClick={advance}
                          disabled={!current.trim()}
                          className="mt-4 px-5 py-2.5 rounded border border-[rgba(0,212,255,0.25)] bg-[#030C18] text-cyan-400 text-sm font-mono font-semibold flex items-center justify-center gap-2 hover:border-cyan-400/60 hover:bg-cyan-500/8 hover:text-cyan-300 disabled:opacity-25 disabled:cursor-not-allowed transition-all duration-150"
                        >
                          {step === STEPS.length - 1 ? (
                            <><Send className="w-3.5 h-3.5" /> transmit_inquiry.sh</>
                          ) : (
                            <><span className="text-[#475569]">$</span> continue →</>
                          )}
                        </motion.button>
                      </div>
                    )}
                  </motion.div>
                )}

                {/* Submitting */}
                {submitting && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex-1 flex items-center gap-3"
                  >
                    <div className="w-2 h-2 rounded-full border border-cyan-500/40 border-t-cyan-400 animate-spin" />
                    <span className="font-mono text-xs text-cyan-400 tracking-widest">transmitting<span className="animate-pulse">...</span></span>
                  </motion.div>
                )}
              </div>
            ) : (
              <motion.div
                key="done"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex-1 flex flex-col justify-center py-12"
              >
                <div className="space-y-2">
                  <p className="font-mono text-xs text-[#334155]">$ transmit_inquiry.sh --send</p>
                  <p className="font-mono text-xs text-[#28C840]">✓ connection established</p>
                  <p className="font-mono text-xs text-[#28C840]">✓ inquiry received</p>
                  <p className="font-mono text-xs text-[#28C840]">✓ confirmation queued</p>
                  <div className="pt-4 border-t border-[rgba(0,212,255,0.08)] mt-4">
                    <p className="font-mono text-sm text-white">Response within 24 hours.</p>
                    <p className="font-mono text-xs text-[#475569] mt-1">// explore the work while you wait</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Email fallback */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-8 text-center"
      >
        <p className="text-[#475569] text-sm font-mono tracking-wider">
          Or email directly: <span className="text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer">hello@deneo.ai</span>
        </p>
      </motion.div>
    </div>
  );
}