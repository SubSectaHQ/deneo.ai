import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BOOT_STEPS = [
  { text: 'INITIALISING DENEO.AI...', delay: 0 },
  { text: 'LOADING SYSTEM MODULES...', delay: 600 },
  { text: 'CONNECTING ARCHITECTURE LAYER...', delay: 1200 },
  { text: 'DENEO.AI ONLINE', delay: 1900, final: true },
];

export default function BootSequence({ onComplete }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timers = BOOT_STEPS.map((step, i) =>
      setTimeout(() => {
        setCurrentStep(i);
        if (step.final) {
          setTimeout(() => {
            setDone(true);
            onComplete?.();
          }, 600);
        }
      }, step.delay)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="font-mono text-xs tracking-widest">
      <div className="flex flex-col gap-1">
        {BOOT_STEPS.slice(0, currentStep + 1).map((step, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className={`flex items-center gap-2 ${
              step.final
                ? 'text-emerald-400'
                : i === currentStep
                ? 'text-[#94A3B8]'
                : 'text-[#475569]'
            }`}
          >
            <span className={step.final ? 'text-emerald-400' : 'text-electric-blue'}>
              {step.final ? '✓' : '›'}
            </span>
            {step.text}
            {i === currentStep && !done && (
              <span className="w-1.5 h-3.5 bg-current cursor-blink inline-block ml-0.5" />
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}