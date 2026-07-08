/**
 * CommandMenu — global ⌘K / Ctrl+K command palette.
 *
 * A keyboard-first navigation + action overlay in the DENEO.AI terminal aesthetic.
 * Fully keyboard navigable (↑ ↓ Home End Enter Esc), fuzzy filtered, grouped, and
 * accessible (combobox + listbox semantics). Truth-safe: every command is a real
 * navigation target, an external project URL, or a real utility action.
 *
 * Usage (mounted once, site-wide, in GlobalLayout):
 *   <CommandMenu open={open} onOpenChange={setOpen} />
 *
 * It also installs its own global shortcuts:
 *   - ⌘K / Ctrl+K   toggle
 *   - /             open (when not typing in a field)
 */

import { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Search, CornerDownLeft, ArrowUp, ArrowDown, Command as CommandIcon,
  Home, FolderGit2, User, Mail, ExternalLink, Copy, Link2, ArrowUpToLine, Check,
} from 'lucide-react';
import { SEED_PROJECTS } from '@/lib/projectSeedData';

const EMAIL = 'hello@deneo.ai';

const isMac = typeof navigator !== 'undefined' && /mac|iphone|ipad|ipod/i.test(navigator.platform || navigator.userAgent);
const MOD = isMac ? '⌘' : 'Ctrl';

const copyText = async (text) => {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch { /* fall through */ }
  try {
    const el = document.createElement('textarea');
    el.value = text;
    el.style.position = 'fixed';
    el.style.opacity = '0';
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    return true;
  } catch {
    return false;
  }
};

export default function CommandMenu({ open, onOpenChange }) {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [feedback, setFeedback] = useState(null);

  const inputRef = useRef(null);
  const listRef = useRef(null);
  const itemRefs = useRef([]);
  const triggerRef = useRef(null);
  const feedbackTimer = useRef(null);

  const setOpen = useCallback((v) => onOpenChange?.(v), [onOpenChange]);

  const flash = useCallback((msg) => {
    setFeedback(msg);
    clearTimeout(feedbackTimer.current);
    feedbackTimer.current = setTimeout(() => setFeedback(null), 1600);
  }, []);

  // ---- Command catalogue (all real, truth-safe) -------------------------
  const commands = useMemo(() => {
    const go = (to) => () => { setOpen(false); navigate(to); };

    const nav = [
      { id: 'nav-home', group: 'Navigate', label: 'Home', icon: Home, keywords: 'index start landing', run: go('/') },
      { id: 'nav-systems', group: 'Navigate', label: 'Projects', icon: FolderGit2, keywords: 'systems work portfolio builds', run: go('/systems') },
      { id: 'nav-about', group: 'Navigate', label: 'About', icon: User, keywords: 'bio profile deneo who', run: go('/about') },
      { id: 'nav-contact', group: 'Navigate', label: 'Contact', icon: Mail, keywords: 'inquiry email hire get in touch', run: go('/contact') },
    ];

    const projects = [];
    (SEED_PROJECTS || []).forEach((p) => {
      projects.push({
        id: `proj-${p.slug}`,
        group: 'Projects',
        label: `View ${p.title}`,
        icon: FolderGit2,
        keywords: `${p.title} ${(p.tags || []).join(' ')} ${p.category || ''} case study`,
        run: go(`/systems/${p.slug}`),
      });
      if (p.url) {
        projects.push({
          id: `live-${p.slug}`,
          group: 'Projects',
          label: `Open ${p.title} external site`,
          icon: ExternalLink,
          keywords: `${p.title} website url visit external ${p.url}`,
          hint: '↗',
          closeOnRun: false,
          run: () => { window.open(p.url, '_blank', 'noopener,noreferrer'); flash(`Opened ${p.title}`); },
        });
      }
    });

    const actions = [
      {
        id: 'act-copy-email', group: 'Actions', label: 'Copy email address', icon: Copy,
        keywords: 'mail contact hello clipboard', closeOnRun: false,
        run: async () => { (await copyText(EMAIL)) ? flash(`Copied ${EMAIL}`) : flash('Copy failed'); },
      },
      {
        id: 'act-copy-link', group: 'Actions', label: 'Copy link to this page', icon: Link2,
        keywords: 'url share clipboard current', closeOnRun: false,
        run: async () => { (await copyText(window.location.href)) ? flash('Page link copied') : flash('Copy failed'); },
      },
      {
        id: 'act-start', group: 'Actions', label: 'Start a project', icon: Mail,
        keywords: 'hire brief inquiry work together contact', run: go('/contact'),
      },
      {
        id: 'act-top', group: 'Actions', label: 'Scroll to top', icon: ArrowUpToLine,
        keywords: 'back up beginning', closeOnRun: false,
        run: () => { window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }); flash('Back to top'); },
      },
    ];

    return [...nav, ...projects, ...actions];
  }, [navigate, setOpen, flash, reduceMotion]);

  // ---- Fuzzy-ish filtering ----------------------------------------------
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    const terms = q.split(/\s+/);
    return commands.filter((c) => {
      const hay = `${c.label} ${c.keywords || ''} ${c.group}`.toLowerCase();
      return terms.every((t) => hay.includes(t));
    });
  }, [query, commands]);

  // Reset selection when the result set changes.
  useEffect(() => { setActive(0); }, [query]);
  useEffect(() => {
    if (active > filtered.length - 1) setActive(Math.max(0, filtered.length - 1));
  }, [filtered, active]);

  // ---- Open / close side-effects ----------------------------------------
  useEffect(() => {
    if (open) {
      triggerRef.current = document.activeElement;
      setQuery('');
      setActive(0);
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      const t = setTimeout(() => inputRef.current?.focus(), 30);
      return () => {
        clearTimeout(t);
        document.body.style.overflow = prevOverflow;
        if (triggerRef.current?.focus) triggerRef.current.focus();
      };
    }
  }, [open]);

  // ---- Global shortcuts (toggle / quick-open) ---------------------------
  useEffect(() => {
    const onKey = (e) => {
      const mod = e.metaKey || e.ctrlKey;
      if (mod && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault();
        setOpen(!open);
        return;
      }
      if (!open && e.key === '/') {
        const el = document.activeElement;
        const typing = el && (
          el.tagName === 'INPUT' ||
          el.tagName === 'TEXTAREA' ||
          (el instanceof HTMLElement && el.isContentEditable)
        );
        if (!typing) { e.preventDefault(); setOpen(true); }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, setOpen]);

  // ---- In-palette navigation keys ---------------------------------------
  const runCommand = useCallback((cmd) => {
    if (!cmd) return;
    if (cmd.closeOnRun !== false) setOpen(false);
    cmd.run?.();
  }, [setOpen]);

  const onListKeyDown = useCallback((e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setActive(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setActive(Math.max(0, filtered.length - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      runCommand(filtered[active]);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setOpen(false);
    }
  }, [filtered, active, runCommand, setOpen]);

  // Keep the active row scrolled into view.
  useEffect(() => {
    const node = itemRefs.current[active];
    if (node) node.scrollIntoView({ block: 'nearest' });
  }, [active]);

  if (!open) return null;

  const panelMotion = reduceMotion
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { opacity: 0, scale: 0.97, y: -10 },
        animate: { opacity: 1, scale: 1, y: 0 },
        exit: { opacity: 0, scale: 0.97, y: -10 },
        transition: { duration: 0.18, ease: [0.25, 0.46, 0.45, 0.94] },
      };

  let lastGroup = null;

  return (
    <AnimatePresence>
      <motion.div
        key="cmd-root"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[14vh]"
        aria-hidden={false}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-[rgba(3,6,14,0.78)] backdrop-blur-md"
          onClick={() => setOpen(false)}
        />

        {/* Panel */}
        <motion.div
          {...panelMotion}
          role="dialog"
          aria-modal="true"
          aria-label="Command menu"
          onKeyDown={onListKeyDown}
          className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-[rgba(0,212,255,0.18)]
                     bg-[rgba(9,13,24,0.96)] shadow-[0_32px_80px_-12px_rgba(0,0,0,0.8)]
                     ring-1 ring-[rgba(59,130,246,0.06)]"
        >
          {/* Search row */}
          <div className="flex items-center gap-3 border-b border-[rgba(59,130,246,0.12)] px-4 py-3.5">
            <Search className="h-4 w-4 shrink-0 text-cyan-400/70" />
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects, pages, actions…"
              role="combobox"
              aria-expanded="true"
              aria-controls="cmd-listbox"
              aria-activedescendant={filtered[active]?.id}
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              className="flex-1 bg-transparent font-mono text-sm text-white placeholder-[#475569] outline-none"
            />
            <kbd className="hidden select-none rounded border border-[rgba(59,130,246,0.18)] bg-[rgba(59,130,246,0.06)]
                            px-1.5 py-0.5 font-mono text-[10px] tracking-widest text-[#64748B] sm:block">
              ESC
            </kbd>
          </div>

          {/* Results */}
          <div
            ref={listRef}
            id="cmd-listbox"
            role="listbox"
            aria-label="Commands"
            className="max-h-[min(56vh,420px)] overflow-y-auto py-2"
          >
            {filtered.length === 0 ? (
              <div className="px-4 py-10 text-center">
                <p className="font-mono text-xs tracking-widest text-[#475569]">NO MATCHING COMMANDS</p>
                <p className="mt-2 font-mono text-[11px] text-[#334155]">try “contact”, “canitick”, or “email”</p>
              </div>
            ) : (
              filtered.map((cmd, i) => {
                const Icon = cmd.icon || CommandIcon;
                const isActive = i === active;
                const showHeader = cmd.group !== lastGroup;
                lastGroup = cmd.group;
                return (
                  <div key={cmd.id}>
                    {showHeader && (
                      <div className="px-4 pb-1 pt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#475569]">
                        {cmd.group}
                      </div>
                    )}
                    <button
                      ref={(el) => (itemRefs.current[i] = el)}
                      id={cmd.id}
                      tabIndex={-1}
                      role="option"
                      aria-selected={isActive}
                      onMouseMove={() => setActive(i)}
                      onClick={() => runCommand(cmd)}
                      className={`group relative mx-2 flex w-[calc(100%-1rem)] items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors duration-100 ${
                        isActive ? 'bg-[rgba(0,212,255,0.08)]' : 'hover:bg-[rgba(59,130,246,0.05)]'
                      }`}
                    >
                      {/* Active accent bar */}
                      <span
                        className={`absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-full bg-cyan-400 transition-opacity ${
                          isActive ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                      <Icon className={`h-4 w-4 shrink-0 transition-colors ${isActive ? 'text-cyan-300' : 'text-[#64748B]'}`} />
                      <span className={`flex-1 truncate text-sm transition-colors ${isActive ? 'text-white' : 'text-[#94A3B8]'}`}>
                        {cmd.label}
                      </span>
                      {cmd.hint && (
                        <span className="font-mono text-xs text-[#475569]">{cmd.hint}</span>
                      )}
                      {isActive && (
                        <CornerDownLeft className="h-3.5 w-3.5 text-cyan-400/70" />
                      )}
                    </button>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between border-t border-[rgba(59,130,246,0.1)] px-4 py-2.5">
            <div className="flex items-center gap-3 font-mono text-[10px] tracking-widest text-[#475569]">
              <span className="flex items-center gap-1"><ArrowUp className="h-3 w-3" /><ArrowDown className="h-3 w-3" /> NAVIGATE</span>
              <span className="flex items-center gap-1"><CornerDownLeft className="h-3 w-3" /> SELECT</span>
            </div>
            <AnimatePresence mode="wait">
              {feedback ? (
                <motion.span
                  key={feedback}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  className="flex items-center gap-1.5 font-mono text-[10px] tracking-widest text-emerald-400"
                >
                  <Check className="h-3 w-3" /> {feedback.toUpperCase()}
                </motion.span>
              ) : (
                <span className="flex items-center gap-1.5 font-mono text-[10px] tracking-widest text-[#475569]">
                  <CommandIcon className="h-3 w-3" /> {MOD} K
                </span>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
