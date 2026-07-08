/**
 * DS: GlassModal
 *
 * Purpose: Overlay dialog / modal with glass card surface.
 *
 * Variants:
 *   default — centered, backdrop blur overlay
 *   drawer  — slides in from bottom on mobile (full-width)
 *
 * States: open, closed (AnimatePresence handles mount/unmount)
 * Mobile: near full-width, reduced padding
 * Animation: fade+scale in on open, fade+scale out on close
 * Spacing: p-6 inner, max-w-lg default
 * Typography: inherits
 *
 * Usage:
 *   <GlassModal isOpen={open} onClose={() => setOpen(false)} title="Confirm">
 *     ...children
 *   </GlassModal>
 */

import { useEffect, useId, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export default function GlassModal({
  isOpen,
  onClose,
  title,
  children,
  maxWidth = 'max-w-lg',
}) {
  const titleId = useId();
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    triggerRef.current = document.activeElement;
    dialogRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose?.();
        return;
      }

      if (event.key !== 'Tab') return;

      const focusable = dialogRef.current?.querySelectorAll(
        'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable || focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      triggerRef.current?.focus?.();
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[rgba(5,10,20,0.8)] backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Dialog */}
          <motion.div
            key="modal"
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={title ? titleId : undefined}
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
            className={`
              fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50
              w-[calc(100vw-2rem)] ${maxWidth}
              bg-[rgba(13,21,38,0.92)] backdrop-blur-[24px]
              border border-[rgba(59,130,246,0.2)] rounded-2xl shadow-[0_24px_64px_rgba(0,0,0,0.6)]
              p-6
            `}
          >
            {/* Header */}
            {(title || onClose) && (
              <div className="flex items-center justify-between mb-5">
                {title && (
                  <h3 id={titleId} className="text-base font-bold text-white tracking-tight">{title}</h3>
                )}
                {onClose && (
                  <button
                    onClick={onClose}
                    aria-label="Close dialog"
                    className="w-7 h-7 rounded-lg flex items-center justify-center text-[#475569] hover:text-white hover:bg-[rgba(59,130,246,0.1)] transition-all duration-150"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            )}
            {children}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}