import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw, X } from 'lucide-react';

export default function PWAUpdatePrompt() {
  const [show, setShow] = useState(false);
  const [registration, setRegistration] = useState(null);

  useEffect(() => {
    if (!('serviceWorker' in navigator)) return;

    const handleUpdate = (reg) => {
      if (reg.waiting) {
        setRegistration(reg);
        setShow(true);
      }
      reg.addEventListener('updatefound', () => {
        const newWorker = reg.installing;
        if (!newWorker) return;
        newWorker.addEventListener('statechange', () => {
          if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
            setRegistration(reg);
            setShow(true);
          }
        });
      });
    };

    navigator.serviceWorker.getRegistration().then((reg) => {
      if (reg) handleUpdate(reg);
    });
  }, []);

  const handleUpdate = () => {
    if (registration?.waiting) {
      registration.waiting.postMessage({ type: 'SKIP_WAITING' });
    }
    window.location.reload();
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 80 }}
          transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100vw-3rem)] max-w-sm"
        >
          <div className="glass-elevated rounded-2xl p-4 border border-[rgba(59,130,246,0.25)] shadow-glow-blue flex items-center gap-4">
            <div className="flex-1">
              <p className="text-sm font-semibold text-white leading-snug">Update available</p>
              <p className="text-xs text-[#64748B] mt-0.5">Refresh to get the latest version.</p>
            </div>
            <button
              onClick={handleUpdate}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-electric-blue/20 border border-electric-blue/30
                         text-electric-blue text-xs font-mono tracking-wide hover:bg-electric-blue/30 transition-colors shrink-0"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Update
            </button>
            <button
              onClick={() => setShow(false)}
              className="text-[#475569] hover:text-white transition-colors p-1 shrink-0"
              aria-label="Dismiss"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}