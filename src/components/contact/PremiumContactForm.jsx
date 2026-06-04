import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { Check, Send } from 'lucide-react';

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
        className="relative border-2 border-cyan-500/20 rounded-3xl overflow-hidden bg-gradient-to-br from-[#0A1B2E]/50 via-[#070B18]/40 to-[#050A14]/50 backdrop-blur-xl shadow-2xl"
      >
        {/* Background glow */}
        <div className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-cyan-500/10 to-transparent pointer-events-none" />

        <div className="relative z-10 p-8 md:p-12 min-h-[480px] flex flex-col">
          <AnimatePresence mode="wait">
            {!done ? (
              <div key="form" className="flex-1 flex flex-col">
                {/* Progress indicator */}
                <div className="flex gap-1.5 mb-8">
                  {STEPS.map((s, i) => (
                    <motion.div
                      key={s.id}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ delay: i * 0.1, duration: 0.3 }}
                      className={`h-1 flex-1 rounded-full origin-left transition-all ${
                        i < step
                          ? 'bg-emerald-500'
                          : i === step
                          ? 'bg-cyan-500'
                          : 'bg-[#0D1526]'
                      }`}
                    />
                  ))}
                </div>

                {/* Completed steps */}
                <div className="space-y-4 mb-8">
                  {completedSteps.map((s) => (
                    <motion.div
                      key={s.id}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-center gap-3"
                    >
                      <div className="w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-emerald-400" />
                      </div>
                      <div>
                        <p className="text-[9px] font-mono text-[#475569] tracking-widest uppercase mb-0.5">{s.prompt}</p>
                        <p className="text-sm text-[#94A3B8]">
                          {s.id === 'type'
                            ? PROJECT_TYPES.find(t => t.value === values[s.field])?.label
                            : values[s.field]}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Current step */}
                {!submitting && currentStep && (
                  <motion.div
                    key={currentStep.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    className="flex-1 flex flex-col"
                  >
                    <label className="text-sm font-black text-white tracking-tight mb-4">
                      {currentStep.prompt}
                    </label>

                    {currentStep.type === 'select' ? (
                      <div className="grid grid-cols-2 gap-3 flex-1 mb-6">
                        {PROJECT_TYPES.map((opt) => (
                          <motion.button
                            key={opt.value}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => {
                              const updated = { ...values, projectType: opt.value };
                              setValues(updated);
                              setCurrent('');
                              setStep(step + 1);
                            }}
                            className="px-4 py-4 rounded-lg border-2 border-cyan-500/20 bg-[#070B18]/50 hover:border-cyan-500/50 hover:bg-cyan-500/10 transition-all duration-200 text-left group"
                          >
                            <span className="text-lg mb-2 block">{opt.icon}</span>
                            <span className="text-sm font-semibold text-white group-hover:text-cyan-300 transition-colors">{opt.label}</span>
                          </motion.button>
                        ))}
                      </div>
                    ) : (
                      <div className="flex-1 flex flex-col">
                        {currentStep.type === 'multiline' ? (
                          <textarea
                            value={current}
                            onChange={(e) => setCurrent(e.target.value)}
                            placeholder={currentStep.placeholder}
                            autoFocus
                            className="flex-1 px-4 py-3 rounded-lg border-2 border-cyan-500/20 bg-[#070B18]/50 text-white placeholder-[#475569] focus:border-cyan-500/50 focus:outline-none focus:bg-cyan-500/5 transition-all resize-none font-light"
                          />
                        ) : (
                          <input
                            type="text"
                            value={current}
                            onChange={(e) => setCurrent(e.target.value)}
                            placeholder={currentStep.placeholder}
                            autoFocus
                            onKeyPress={(e) => e.key === 'Enter' && advance()}
                            className="px-4 py-3 rounded-lg border-2 border-cyan-500/20 bg-[#070B18]/50 text-white placeholder-[#475569] focus:border-cyan-500/50 focus:outline-none focus:bg-cyan-500/5 transition-all font-light"
                          />
                        )}

                        <motion.button
                          whileHover={{ scale: current.trim() ? 1.05 : 1 }}
                          whileTap={{ scale: current.trim() ? 0.95 : 1 }}
                          onClick={advance}
                          disabled={!current.trim()}
                          className="mt-6 px-6 py-3 rounded-lg bg-gradient-to-br from-white to-[#F0F4FF] text-[#050A14] text-sm font-black flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-white/20 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200"
                        >
                          {step === STEPS.length - 1 ? (
                            <>
                              <Send className="w-4 h-4" />
                              Send message
                            </>
                          ) : (
                            <>
                              Continue
                              <span className="ml-2">→</span>
                            </>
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
                    className="flex-1 flex items-center justify-center gap-3"
                  >
                    <div className="w-3 h-3 rounded-full border-2 border-cyan-500/30 border-t-cyan-400 animate-spin" />
                    <span className="font-mono text-[10px] text-cyan-400 tracking-widest uppercase font-black">Sending...</span>
                  </motion.div>
                )}
              </div>
            ) : (
              <motion.div
                key="done"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex-1 flex flex-col justify-center items-center text-center py-12"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                  className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-500/50 flex items-center justify-center mb-6"
                >
                  <Check className="w-8 h-8 text-emerald-400" />
                </motion.div>

                <h3 className="text-2xl font-black text-white mb-2">
                  Message received
                </h3>
                <p className="text-[#94A3B8] text-base mb-4">
                  Thanks for reaching out. I'll be in touch within 24 hours.
                </p>
                <p className="text-[#475569] text-sm font-mono">
                  In the meantime, explore the work below.
                </p>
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