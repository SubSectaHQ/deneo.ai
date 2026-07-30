import { useCallback, useEffect, useRef, useState } from 'react';
import Shot from '@/components/ui/Shot';
import { PROJECT_SHOTS } from '@/lib/projectShots';

/**
 * A browseable set of product screenshots for one project.
 *
 * Replaces five near-identical *RichMockup components that each reimplemented
 * the same active-index + thumbnail-strip logic. Unlike those, this one is
 * operable from the keyboard: the thumbnails are a real tablist, so arrow keys
 * move between screenshots and the selected state is announced.
 *
 * @param {string} slug        Project slug — keys into PROJECT_SHOTS.
 * @param {string} projectName Used to build meaningful alt text.
 * @param {boolean} eager      Set when this deck is above the fold.
 */
export default function ScreenshotDeck({ slug, projectName, eager = false, className = '' }) {
  const shots = PROJECT_SHOTS[slug] ?? [];
  const [active, setActive] = useState(0);
  const tabRefs = useRef([]);

  // A project's shot list can change under us (live data vs. seed); never leave
  // the index pointing past the end.
  useEffect(() => {
    setActive((i) => (i < shots.length ? i : 0));
  }, [shots.length]);

  const move = useCallback(
    (delta) => {
      const next = (active + delta + shots.length) % shots.length;
      setActive(next);
      tabRefs.current[next]?.focus();
    },
    [active, shots.length],
  );

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); move(1); }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
    else if (e.key === 'Home') { e.preventDefault(); setActive(0); tabRefs.current[0]?.focus(); }
    else if (e.key === 'End') { e.preventDefault(); const l = shots.length - 1; setActive(l); tabRefs.current[l]?.focus(); }
  };

  if (shots.length === 0) return null;
  const current = shots[active];

  return (
    <figure className={`flex h-full flex-col ${className}`}>
      <div className="relative flex-1 overflow-hidden">
        <Shot
          key={current.name}
          name={current.name}
          alt={`${projectName} — ${current.caption}`}
          eager={eager && active === 0}
          className="h-full w-full object-cover"
          objectPosition="top"
        />
      </div>

      {shots.length > 1 && (
        <div
          role="tablist"
          aria-label={`${projectName} screenshots`}
          onKeyDown={onKeyDown}
          className="flex shrink-0 items-center gap-1.5 overflow-x-auto px-2 py-2"
        >
          {shots.map((s, i) => (
            <button
              key={s.name}
              ref={(el) => { tabRefs.current[i] = el; }}
              role="tab"
              type="button"
              aria-selected={i === active}
              aria-label={s.caption}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className={`h-1 shrink-0 rounded-full transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 ${
                i === active ? 'w-7 bg-current opacity-100' : 'w-3 bg-current opacity-25 hover:opacity-60'
              }`}
            />
          ))}
          <figcaption className="ml-2 shrink-0 truncate text-[11px] tabular-nums opacity-50">
            {current.caption}
          </figcaption>
        </div>
      )}
    </figure>
  );
}
