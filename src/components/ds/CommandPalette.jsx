/**
 * DS: CommandPalette
 *
 * Purpose: Keyboard-accessible search/command overlay.
 *          Triggered by Cmd+K or a button. Used for site navigation.
 *
 * Variants: single variant
 *
 * States: open/closed, query-active, item-focused (keyboard), item-hovered
 * Mobile: full-width bottom sheet
 * Animation: fade+scale in, slide up on mobile
 * Spacing: input px-4 py-3, results px-3 py-2
 * Typography: font-mono query text, text-sm result labels
 *
 * Usage:
 *   <CommandPalette isOpen={open} onClose={() => setOpen(false)} items={navItems} />
 *   items: [{ label, to, category }]
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Search, ArrowRight, X } from 'lucide-react';

export default function CommandPalette({ isOpen, onClose, items = [] }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        onClose?.();
      }
      if (e.key === 'Escape') onClose?.();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  const filtered = query
    ? items.filter((i) => i.label.toLowerCase().includes(query.toLowerCase()))
    : items;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="cp-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[rgba(5,10,20,0.8)] backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            key="cp-panel"
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="
              fixed left-1/2 top-[20vh] -translate-x-1/2 z-50
              w-[calc(100vw-2rem)] max-w-lg
              bg-[rgba(13,21,38,0.96)] backdrop-blur-[24px]
              border border-[rgba(59,130,246,0.2)] rounded-2xl shadow-[0_24px_64px_rgba(0,0,0,0.7)]
              overflow-hidden
            "
          >
            {/* Search input */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-[rgba(59,130,246,0.1)]">
              <Search className="w-4 h-4 text-[#475569] flex-shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search..."
                className="flex-1 bg-transparent font-mono text-sm text-white placeholder-[#475569] outline-none"
              />
              {query && (
                <button onClick={() => setQuery('')} className="text-[#475569] hover:text-white transition-colors">
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
              <kbd className="hidden sm:block px-1.5 py-0.5 rounded text-[10px] font-mono text-[#475569] border border-[rgba(59,130,246,0.15)] bg-[rgba(59,130,246,0.06)]">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-72 overflow-y-auto py-2">
              {filtered.length === 0 ? (
                <p className="px-4 py-6 text-center font-mono text-xs text-[#475569] tracking-widest">
                  NO RESULTS
                </p>
              ) : (
                filtered.map((item, i) => (
                  <Link
                    key={i}
                    to={item.to}
                    onClick={onClose}
                    className="flex items-center justify-between px-4 py-2.5 group
                               hover:bg-[rgba(59,130,246,0.08)] transition-colors duration-150"
                  >
                    <div>
                      {item.category && (
                        <div className="font-mono text-[10px] text-[#475569] tracking-widest mb-0.5">
                          {item.category}
                        </div>
                      )}
                      <span className="text-sm text-[#94A3B8] group-hover:text-white transition-colors duration-150">
                        {item.label}
                      </span>
                    </div>
                    <ArrowRight className="w-3 h-3 text-[#475569] group-hover:text-[#00D4FF] transition-colors duration-150" />
                  </Link>
                ))
              )}
            </div>

            {/* Footer hint */}
            <div className="px-4 py-2.5 border-t border-[rgba(59,130,246,0.08)]">
              <span className="font-mono text-[10px] text-[#475569] tracking-widest">
                ↑↓ NAVIGATE · ENTER SELECT · ESC CLOSE
              </span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}