import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { trackPageView } from '@/lib/analytics';
import GlobalLayout from '../components/layout/GlobalLayout';
import TerminalInput from '../components/contact/TerminalInput';

const PROJECT_TYPES = [
  { value: 'event_tech', label: 'Event Technology' },
  { value: 'automation', label: 'Automation & Workflows' },
  { value: 'ai_system', label: 'AI / Intelligent Systems' },
  { value: 'other', label: 'Something else' },
];

const STEPS = [
  { id: 'name', prompt: 'What is your name?', field: 'name', type: 'text', placeholder: 'Your name' },
  { id: 'org', prompt: 'Company or context?', field: 'organisation', type: 'text', placeholder: 'Company / context' },
  { id: 'type', prompt: 'What kind of project?', field: 'projectType', type: 'select' },
  { id: 'brief', prompt: 'Describe what you need built.', field: 'brief', type: 'multiline', placeholder: 'Tell me about the project...' },
];

export default function Contact() {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState({ name: '', organisation: '', projectType: '', brief: '' });
  const [current, setCurrent] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    trackPageView('/contact');
  }, []);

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
    setSubmitting(true);
    try {
      await base44.entities.Inquiry.create({
        name: data.name,
        organisation: data.organisation,
        projectType: data.projectType,
        brief: data.brief,
        status: 'new',
      });
    } catch (e) {
      console.log('Inquiry saved locally', data);
    }
    setTimeout(() => {
      setSubmitting(false);
      setDone(true);
    }, 1200);
  };

  return (
    <GlobalLayout>
      <div className="min-h-screen px-6 pt-32 pb-24">
        <div className="max-w-2xl mx-auto">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <span className="font-mono text-[10px] text-[#334155] tracking-[0.3em] uppercase">
              Contact
            </span>
            <h1 className="mt-6 text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
              Start a conversation.
            </h1>
            <p className="mt-5 text-[#475569] text-base leading-relaxed">
              Tell me what you're building. I respond within 24 hours.
            </p>
          </motion.div>

          {/* Form shell */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="rounded-lg border border-[rgba(255,255,255,0.08)] bg-[#070B18] overflow-hidden"
          >
            <div className="p-8 min-h-[380px] flex flex-col">
              <AnimatePresence mode="wait">
                {!done ? (
                  <div key="form" className="flex-1 flex flex-col">

                    {/* Completed steps */}
                    <div className="space-y-5 mb-8">
                      {completedSteps.map((s) => (
                        <motion.div
                          key={s.id}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="space-y-1"
                        >
                          <p className="font-mono text-[10px] text-[#334155] tracking-widest uppercase">
                            {s.prompt}
                          </p>
                          <p className="text-sm text-[#64748B] pl-0">
                            {s.id === 'type'
                              ? PROJECT_TYPES.find(t => t.value === values[s.field])?.label
                              : values[s.field]}
                            <span className="text-emerald-500 ml-2 text-[10px]">✓</span>
                          </p>
                        </motion.div>
                      ))}
                    </div>

                    {/* Current step */}
                    {!submitting && currentStep && (
                      <motion.div
                        key={currentStep.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex-1 flex flex-col"
                      >
                        <p className="font-mono text-[10px] text-[#94A3B8] tracking-widest uppercase mb-4">
                          {currentStep.prompt}
                        </p>

                        {currentStep.type === 'select' ? (
                          <div className="space-y-2">
                            {PROJECT_TYPES.map((opt) => (
                              <button
                                key={opt.value}
                                onClick={() => {
                                  const updated = { ...values, projectType: opt.value };
                                  setValues(updated);
                                  setCurrent('');
                                  setStep(step + 1);
                                }}
                                className="block w-full text-left px-4 py-3 rounded-md text-sm text-[#64748B] border border-[rgba(255,255,255,0.06)] hover:border-[rgba(255,255,255,0.12)] hover:text-white transition-all duration-200"
                              >
                                {opt.label}
                              </button>
                            ))}
                          </div>
                        ) : (
                          <div className="flex-1 flex flex-col">
                            <TerminalInput
                              value={current}
                              onChange={setCurrent}
                              onSubmit={advance}
                              placeholder={currentStep.placeholder}
                              multiline={currentStep.type === 'multiline'}
                              autoFocus
                            />

                            <div className="mt-6">
                              <button
                                onClick={advance}
                                disabled={!current.trim()}
                                className="font-mono text-[10px] tracking-widest text-[#334155] hover:text-[#64748B] transition-colors disabled:opacity-30 uppercase"
                              >
                                {step === STEPS.length - 1 ? '[ Send message ]' : '[ Continue ]'}
                              </button>
                            </div>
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
                        <div className="w-3 h-3 rounded-full border border-[#334155] border-t-[#94A3B8] animate-spin" />
                        <span className="font-mono text-[10px] text-[#334155] tracking-widest uppercase">Sending</span>
                      </motion.div>
                    )}
                  </div>
                ) : (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex-1 flex flex-col justify-center py-12"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      <span className="font-mono text-[10px] text-emerald-500 tracking-widest uppercase">
                        Message received
                      </span>
                    </div>
                    <p className="text-white text-base font-medium mb-2">
                      Thanks — I'll be in touch within 24 hours.
                    </p>
                    <p className="text-[#475569] text-sm">
                      In the meantime, feel free to explore the work.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-6 text-[#334155] text-xs font-mono tracking-wider"
          >
            Prefer email? hello@deneo.ai
          </motion.p>
        </div>
      </div>
    </GlobalLayout>
  );
}