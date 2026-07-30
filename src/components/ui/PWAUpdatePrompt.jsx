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
          {/* Was glass + rounded-2xl + shadow-glow-blue — and shadow-glow-blue no
              longer exists as a token, so it was rendering nothing at all. This
              is mounted on every route, so it has to speak the register system. */}
          <div
            role="status"
            className="flex items-center gap-4 border border-rule-strong bg-ground-raised p-4"
          >
            <div className="flex-1">
              <p className="text-sm text-ink" style={{ fontVariationSettings: "'wdth' 100, 'wght' 600" }}>
                A new build is available
              </p>
              <p className="small-print mt-0.5">Reload to pick it up.</p>
            </div>
            <button
              type="button"
              onClick={handleUpdate}
              className="folio flex shrink-0 items-center gap-2 bg-signal px-3 py-2 text-[color:var(--ink-on-signal)] transition-colors hover:bg-signal-hi"
            >
              <RefreshCw className="h-3 w-3" aria-hidden="true" />
              Reload
            </button>
            <button
              type="button"
              onClick={() => setShow(false)}
              className="shrink-0 p-1 text-ink-3 transition-colors hover:text-ink"
              aria-label="Dismiss"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}