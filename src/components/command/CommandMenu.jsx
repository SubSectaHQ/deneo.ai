import { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { seedProjects, fetchProjects } from '@/lib/content';
import { liveHost } from '@/lib/derive';
import { CONTACT_EMAIL as EMAIL } from '@/lib/contact';

/**
 * The command menu — ⌘K / Ctrl+K.
 *
 * A ruled index you can type at. Every entry is a real destination: one of the
 * seven systems, one of the six live domains, one of the four routes, or an
 * action that does something verifiable.
 *
 * Rebuilt for the register. What went: a frosted translucent panel with a 2xl
 * radius, a cyan ring, an 80px drop shadow, rounded rows with a cyan wash, and a
 * lucide icon on every single line. Nine of those rows were the same icon, so the
 * icon column carried no information at all and cost a component render each.
 * Rows are now type on a hairline grid, and the right-hand column carries the one
 * thing that actually differs per row — the category, or the hostname.
 *
 * The catalogue is seeded synchronously from the bundled project data so the
 * palette is fully populated on the first frame it is opened, then reconciled
 * against the live records in the background. A palette that opens empty and
 * fills in a moment later is worse than one that never had a network call.
 */



/**
 * navigator.platform is deprecated and several browsers freeze or spoof it.
 * The userAgent test is the pragmatic one, and Ctrl is the safer default when
 * the answer is unclear — a Mac user shown "Ctrl K" still finds ⌘K by muscle
 * memory, whereas a Windows user shown "⌘ K" is told to press a key they do not
 * have. Matches the same test in NavBar so the hint and the trigger agree.
 */
const isApple = typeof navigator !== 'undefined' && /mac|iphone|ipad|ipod/i.test(navigator.userAgent);
const MOD = isApple ? '⌘' : 'Ctrl';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

const copyText = async (text) => {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch { /* clipboard API is origin- and permission-gated; fall through */ }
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
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [projects, setProjects] = useState(seedProjects);

  const inputRef = useRef(null);
  const panelRef = useRef(null);
  const itemRefs = useRef([]);
  const triggerRef = useRef(null);
  const feedbackTimer = useRef(null);

  const setOpen = useCallback((v) => onOpenChange?.(v), [onOpenChange]);

  const flash = useCallback((msg) => {
    setFeedback(msg);
    clearTimeout(feedbackTimer.current);
    feedbackTimer.current = setTimeout(() => setFeedback(null), 1800);
  }, []);

  useEffect(() => () => clearTimeout(feedbackTimer.current), []);

  // Reconcile the seeded catalogue against the live records once, on first open.
  // Deferred until the palette is actually wanted so the request never competes
  // with the initial page render.
  const hydrated = useRef(false);
  useEffect(() => {
    if (!open || hydrated.current) return;
    hydrated.current = true;
    const ac = new AbortController();
    fetchProjects({ signal: ac.signal })
      .then((rows) => { if (rows?.length) setProjects(rows); })
      .catch(() => { /* seed data is the guaranteed floor */ });
    return () => ac.abort();
  }, [open]);

  // ── The catalogue ────────────────────────────────────────────────────────
  const commands = useMemo(() => {
    const go = (to) => () => { setOpen(false); navigate(to); };

    const systems = projects.map((p) => ({
      id: `sys-${p.slug}`,
      group: 'Systems',
      label: p.title,
      meta: p.category,
      terms: `${p.title} ${p.slug} ${p.category ?? ''} ${(p.tags ?? []).join(' ')} ${(p.techStack ?? []).join(' ')} case study`,
      run: go(`/systems/${p.slug}`),
    }));

    // Only projects with a URL appear here, so the group is exactly as long as
    // the number of shipped domains — six of seven, without asserting six.
    const live = projects
      .filter((p) => p.url)
      .map((p) => ({
        id: `live-${p.slug}`,
        group: 'Live sites',
        label: liveHost(p),
        meta: p.title,
        hint: '↗',
        terms: `${p.title} ${p.slug} ${p.url} open visit external live site`,
        closeOnRun: false,
        run: () => {
          window.open(p.url, '_blank', 'noopener,noreferrer');
          flash(`Opened ${liveHost(p)}`);
        },
      }));

    const pages = [
      { id: 'go-index', group: 'Pages', label: 'Index', meta: '/', terms: 'home landing start', run: go('/') },
      { id: 'go-systems', group: 'Pages', label: 'Systems', meta: '/systems', terms: 'projects work portfolio builds register', run: go('/systems') },
      { id: 'go-about', group: 'Pages', label: 'About', meta: '/about', terms: 'bio who profile deneo background', run: go('/about') },
      { id: 'go-contact', group: 'Pages', label: 'Contact', meta: '/contact', terms: 'brief enquiry inquiry email hire', run: go('/contact') },
    ];

    const actions = [
      {
        id: 'do-email', group: 'Actions', label: 'Copy email address', meta: EMAIL,
        terms: 'mail contact hello clipboard', closeOnRun: false,
        run: async () => flash((await copyText(EMAIL)) ? `Copied ${EMAIL}` : 'Copy failed'),
      },
      {
        id: 'do-link', group: 'Actions', label: 'Copy link to this page', meta: 'clipboard',
        terms: 'url share current address', closeOnRun: false,
        run: async () => flash((await copyText(window.location.href)) ? 'Page link copied' : 'Copy failed'),
      },
      {
        id: 'do-top', group: 'Actions', label: 'Scroll to top', meta: 'Home key',
        terms: 'back up beginning', closeOnRun: false,
        run: () => {
          window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
          flash('Back to top');
        },
      },
    ];

    return [...systems, ...live, ...pages, ...actions];
  }, [projects, navigate, setOpen, flash]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    const terms = q.split(/\s+/);
    return commands.filter((c) => {
      const hay = `${c.label} ${c.meta ?? ''} ${c.terms ?? ''} ${c.group}`.toLowerCase();
      return terms.every((t) => hay.includes(t));
    });
  }, [query, commands]);

  useEffect(() => { setActive(0); }, [query]);
  useEffect(() => {
    if (active > filtered.length - 1) setActive(Math.max(0, filtered.length - 1));
  }, [filtered, active]);

  // ── Open / close side-effects ────────────────────────────────────────────
  useEffect(() => {
    if (!open) return;
    triggerRef.current = document.activeElement;
    setQuery('');
    setActive(0);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    // One frame, not a fixed delay: the panel only has to exist before it can
    // take focus, and a 30ms timer is a race on a slow first paint.
    const raf = requestAnimationFrame(() => inputRef.current?.focus());
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = prevOverflow;
      // Focus goes back where it came from, so closing the palette from the
      // keyboard does not dump the caret at the top of the document.
      triggerRef.current?.focus?.();
    };
  }, [open]);

  // ── Global shortcuts ─────────────────────────────────────────────────────
  useEffect(() => {
    const onKey = (e) => {
      const mod = e.metaKey || e.ctrlKey;
      if (mod && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault();
        setOpen(!open);
        return;
      }
      // Escape lives here as well as on the panel: if focus ever ends up
      // outside the panel, Escape must still close the thing covering the page.
      if (open && e.key === 'Escape') {
        e.preventDefault();
        setOpen(false);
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

  const runCommand = useCallback((cmd) => {
    if (!cmd) return;
    if (cmd.closeOnRun !== false) setOpen(false);
    cmd.run?.();
  }, [setOpen]);

  const onPanelKeyDown = useCallback((e) => {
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
    } else if (e.key === 'Tab') {
      // Focus trap. aria-modal alone is a promise to assistive tech, not a
      // behaviour — without this, Tab walks straight out of the dialog and into
      // the page underneath while the overlay still covers it. The result rows
      // are tabIndex -1 (they are driven by the arrow keys and reported via
      // aria-activedescendant), so in practice this cycles the search field back
      // onto itself; it is written generically so adding a focusable control to
      // the panel later cannot silently break the trap.
      const focusable = panelRef.current?.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }, [filtered, active, runCommand, setOpen]);

  // Keep the highlighted row in view when the arrow keys walk past the fold.
  useEffect(() => {
    itemRefs.current[active]?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  if (!open) return null;

  // Every figure the palette states about itself is counted off the catalogue it
  // just built. Typing "7 systems" here would be a claim that goes stale the day
  // an eighth record lands.
  const count = (group) => commands.filter((c) => c.group === group).length;
  const liveHosts = commands.filter((c) => c.group === 'Live sites').map((c) => c.label);

  let lastGroup = null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[10vh] sm:pt-[14vh]">
      {/* Opaque ground at 92%, not a frosted pane: the page behind is dimmed to
          a shadow of itself rather than smeared, and there is no per-frame blur
          pass over a full-viewport layer. */}
      <div
        className="absolute inset-0 bg-ground opacity-[0.92]"
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Command menu"
        onKeyDown={onPanelKeyDown}
        className="relative w-full max-w-2xl border border-rule-strong bg-ground-raised animate-in fade-in-0 duration-150"
      >
        {/* The prompt line. The default focus ring is suppressed on the field and
            re-expressed as the row's own rule going signal on focus-within — a
            2px offset outline drawn permanently around the input (a text field
            always matches :focus-visible) would sit there the whole time the
            palette is open. The state is still unmistakable, and it is drawn in
            the same vocabulary as the rest of the page. */}
        <div className="flex items-center gap-3 border-b border-rule px-4 py-3.5 transition-colors duration-150 ease-register focus-within:border-signal">
          <span className="folio folio-signal shrink-0" aria-hidden="true">›</span>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${count('Systems')} systems, ${count('Live sites')} live sites, ${count('Pages')} pages`}
            role="combobox"
            aria-expanded="true"
            aria-controls="cmd-listbox"
            aria-activedescendant={filtered[active]?.id}
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            className="min-w-0 flex-1 bg-transparent font-mono text-sm text-ink placeholder:text-ink-3 outline-none focus-visible:outline-none"
          />
          <span className="folio shrink-0">
            {filtered.length} / {commands.length}
          </span>
        </div>

        {/* Results */}
        <div
          id="cmd-listbox"
          role="listbox"
          aria-label="Commands"
          className="max-h-[min(58vh,26rem)] overflow-y-auto"
        >
          {filtered.length === 0 ? (
            <div className="px-4 py-12">
              <p className="folio">No entry matches “{query.trim()}”</p>
              <p className="mt-3 max-w-[52ch] text-[0.8125rem] leading-relaxed text-ink-3">
                Indexed hostnames: {liveHosts.join(', ')}.
              </p>
            </div>
          ) : (
            filtered.map((cmd, i) => {
              const isActive = i === active;
              const showHeader = cmd.group !== lastGroup;
              lastGroup = cmd.group;
              // The wrapper and the group rule are role="presentation" so the
              // listbox still sees an unbroken run of options — a div with an
              // implicit generic role sitting between listbox and option
              // invalidates the relationship in several screen readers. The group
              // name is not lost: it is folded into each option's accessible name.
              return (
                <div key={cmd.id} role="presentation">
                  {showHeader && (
                    <div role="presentation" className="folio rule-b bg-ground-inset px-4 py-2">
                      {cmd.group}
                    </div>
                  )}
                  <button
                    ref={(el) => { itemRefs.current[i] = el; }}
                    id={cmd.id}
                    type="button"
                    tabIndex={-1}
                    role="option"
                    aria-selected={isActive}
                    aria-label={`${cmd.group}: ${cmd.label}${cmd.meta ? ` — ${cmd.meta}` : ''}`}
                    onMouseMove={() => setActive(i)}
                    onClick={() => runCommand(cmd)}
                    className="relative flex w-full items-baseline gap-4 rule-b px-4 py-2.5 text-left"
                  >
                    {/* The highlight is a drawn signal rule down the left edge,
                        scaled on the Y axis so it composites without layout. */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-0.5 origin-top bg-signal transition-transform duration-150 ease-register"
                      style={{ transform: `scaleY(${isActive ? 1 : 0})` }}
                    />
                    <span
                      className={`min-w-0 flex-1 truncate text-[0.9375rem] transition-colors duration-100 ${
                        isActive ? 'text-ink' : 'text-ink-2'
                      }`}
                    >
                      {cmd.label}
                    </span>
                    {cmd.hint && <span className="folio shrink-0" aria-hidden="true">{cmd.hint}</span>}
                    {cmd.meta && (
                      <span className={`folio shrink-0 ${isActive ? 'folio-signal' : ''}`}>{cmd.meta}</span>
                    )}
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-4 px-4 py-2.5">
          <span className="folio">↑↓ move · ↩ open · esc close</span>
          {/* aria-live so a copy confirmation is announced, not just shown. */}
          <span className={`folio shrink-0 ${feedback ? 'folio-signal' : ''}`} aria-live="polite">
            {feedback ?? `${MOD} K`}
          </span>
        </div>
      </div>
    </div>
  );
}
