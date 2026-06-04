import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import GlobalLayout from '../components/layout/GlobalLayout';
import TerminalInput from '../components/contact/TerminalInput';
import AIStatusIndicator from '../components/ui/AIStatusIndicator';
import AnimatedGrid from '@/components/ds/AnimatedGrid';
import {
  TerminalShell,
  TerminalPrompt,
  TerminalTextInput,
  TerminalSelect,
  TerminalSuccess,
} from '@/components/ds/ContactForm';

const PROJECT_TYPES = [
  { value: 'ai_system', label: 'AI System / Infrastructure' },
  { value: 'automation', label: 'Automation & Workflows' },
  { value: 'event_tech', label: 'Event Technology' },
  { value: 'other', label: 'Something else' },
];

const STEPS = [
  { id: 'name', prompt: 'NAME: What is your name?', field: 'name', type: 'text', placeholder: 'Your name...' },
  { id: 'org', prompt: 'ORGANISATION: Company or context?', field: 'organisation', type: 'text', placeholder: 'Company / context...' },
  { id: 'type', prompt: 'PROJECT TYPE: What are you building?', field: 'projectType', type: 'select' },
  { id: 'brief', prompt: 'BRIEF: Describe the project.', field: 'brief', type: 'multiline', placeholder: 'Tell me about what you need built...' },
];

export default function Contact() {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState({ name: '', organisation: '', projectType: '', brief: '' });
  const [current, setCurrent] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [statusState, setStatusState] = useState('active');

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
    setStatusState('loading');
    try {
      await base44.entities.Inquiry.create({
        name: data.name,
        organisation: data.organisation,
        projectType: data.projectType,
        brief: data.brief,
        status: 'new',
      });
    } catch (e) {
      console.log('Inquiry logged locally', data);
    }
    setTimeout(() => {
      setSubmitting(false);
      setDone(true);
      setStatusState('online');
    }, 1800);
  };

  return (
    <GlobalLayout>
      <div className="min-h-screen px-6 pt-28 pb-24 relative">
        <AnimatedGrid variant="sparse" opacity={0.25} />

        <div className="max-w-3xl mx-auto relative">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <span className="font-mono text-[11px] text-[#475569] tracking-widest uppercase">command interface</span>
            <h1 className="text-3xl md:text-5xl font-black text-white mt-4 mb-4 tracking-tight">
              Initiate a project<br />
              <span className="text-gradient">conversation.</span>
            </h1>
            <p className="text-[#94A3B8] leading-relaxed">
              Tell me about what you're building. Response within 24 hours.
            </p>
          </motion.div>

          {/* Terminal shell */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="rounded-xl border border-[rgba(59,130,246,0.2)] bg-[#070B18] overflow-hidden shadow-panel"
          >
            {/* Terminal header */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-[rgba(59,130,246,0.1)] bg-[#0D1526]">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/60" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/60" />
                </div>
                <span className="font-mono text-[10px] text-[#475569] tracking-widest ml-2">DENEO.AI — CONTACT.TERMINAL</span>
              </div>
              <AIStatusIndicator status={statusState} compact />
            </div>

            {/* Terminal body */}
            <div className="p-6 min-h-[420px] flex flex-col">
              <AnimatePresence>
                {!done ? (
                  <div className="flex-1 flex flex-col">
                    {/* Completed steps */}
                    <div className="space-y-4 mb-6">
                      {completedSteps.map((s, i) => (
                        <motion.div
                          key={s.id}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="space-y-1"
                        >
                          <div className="flex items-center gap-2 font-mono text-[11px] text-[#475569]">
                            <span className="text-electric-blue">›</span>
                            <span className="tracking-widest">{s.prompt}</span>
                          </div>
                          <div className="flex items-center gap-2 font-mono text-sm text-[#94A3B8] ml-4">
                            <span className="text-cyan-accent">$</span>
                            <span>{s.id === 'type' ? PROJECT_TYPES.find(t => t.value === values[s.field])?.label || values[s.field] : values[s.field]}</span>
                            <span className="text-emerald-400 ml-1 text-[10px]">✓</span>
                          </div>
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
                        <div className="flex items-center gap-2 font-mono text-[11px] text-electric-blue mb-3">
                          <span>›</span>
                          <span className="tracking-widest">{currentStep.prompt}</span>
                        </div>

                        {currentStep.type === 'select' ? (
                          <div className="ml-4 space-y-2">
                            {PROJECT_TYPES.map((opt) => (
                              <button
                                key={opt.value}
                                onClick={() => {
                                  setCurrent(opt.value);
                                  const updated = { ...values, projectType: opt.value };
                                  setValues(updated);
                                  setCurrent('');
                                  setStep(step + 1);
                                }}
                                className="block w-full text-left px-3 py-2 rounded-lg font-mono text-sm text-[#94A3B8] border border-[rgba(59,130,246,0.1)] hover:border-[rgba(0,212,255,0.3)] hover:text-white transition-all duration-200"
                              >
                                <span className="text-[#475569] mr-2">[{PROJECT_TYPES.indexOf(opt) + 1}]</span>
                                {opt.label}
                              </button>
                            ))}
                          </div>
                        ) : (
                          <div className="ml-4 flex items-start gap-2 flex-1">
                            <span className="font-mono text-cyan-accent text-sm mt-0.5">$</span>
                            <div className="flex-1">
                              <TerminalInput
                                value={current}
                                onChange={setCurrent}
                                onSubmit={advance}
                                placeholder={currentStep.placeholder}
                                multiline={currentStep.type === 'multiline'}
                                autoFocus
                              />
                            </div>
                          </div>
                        )}

                        {currentStep.type !== 'select' && (
                          <div className="mt-6 ml-4">
                            <button
                              onClick={advance}
                              disabled={!current.trim()}
                              className="font-mono text-xs tracking-widest text-[#475569] hover:text-cyan-accent transition-colors disabled:opacity-30 uppercase"
                            >
                              {step === STEPS.length - 1 ? '[ TRANSMIT ENTER ]' : '[ PRESS ENTER / CONTINUE ]'}
                            </button>
                          </div>
                        )}
                      </motion.div>
                    )}

                    {/* Submitting state */}
                    {submitting && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex-1 flex items-center gap-3 font-mono text-xs text-[#94A3B8] tracking-widest"
                      >
                        <div className="w-3 h-3 rounded-full border-2 border-electric-blue border-t-transparent animate-spin" />
                        SENDING...
                      </motion.div>
                    )}
                  </div>
                ) : (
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
                    <div className="mt-8 font-mono text-[11px] text-[#475569] tracking-widest">
                      INQUIRY ID: {Math.random().toString(36).substring(2, 10).toUpperCase()}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Side note */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="mt-6 text-center text-[11px] text-[#475569] font-mono tracking-wider"
          >
            Prefer email? hello@deneo.ai
          </motion.p>
        </div>
      </div>
    </GlobalLayout>
  );
}