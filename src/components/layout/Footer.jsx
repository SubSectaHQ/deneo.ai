import { Link } from 'react-router-dom';
import { SEED_PROJECTS } from '@/lib/projectSeedData';
import { facts, liveHost } from '@/lib/derive';
import { CONTACT_EMAIL } from '@/lib/contact';

/**
 * The colophon.
 *
 * Rather than a three-column sitemap of four links, the footer states what the
 * site is a record of: the systems, their live hostnames, and the counts — all
 * derived, so none of it can drift out of true. The live domains are the most
 * useful outbound links on the page and they were previously nowhere in the
 * footer at all.
 */

const isApple = typeof navigator !== 'undefined' && /mac|iphone|ipad|ipod/i.test(navigator.userAgent);

const PAGES = [
  { label: 'Index', to: '/' },
  { label: 'Systems', to: '/systems' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Footer() {
  const f = facts();
  const shipped = SEED_PROJECTS.filter((p) => p.url);

  return (
    <footer className="rule-t">
      <div className="shell py-14">
        <div className="grid gap-12 md:grid-cols-[1fr_1fr] lg:grid-cols-[1.2fr_1fr_1fr]">
          {/* Deployed work. The most useful links on the page. */}
          <div className="lg:col-span-1">
            <p className="folio">Deployed · {f.liveDomains} of {f.systems}</p>
            <ul className="mt-5 space-y-2">
              {shipped.map((p) => (
                <li key={p.slug}>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rule-in inline-block text-[0.9375rem] text-ink-2 transition-colors hover:text-ink"
                  >
                    {liveHost(p)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="folio">Pages</p>
            <ul className="mt-5 space-y-2">
              {PAGES.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="rule-in inline-block text-[0.9375rem] text-ink-2 transition-colors hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="folio">Direct</p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="rule-in mt-5 inline-block text-[0.9375rem] text-ink-2 transition-colors hover:text-ink"
            >
              {CONTACT_EMAIL}
            </a>
            <p className="small-print mt-6">
              Press{' '}
              <kbd className="border border-rule px-1.5 py-0.5 font-mono text-[0.6875rem] text-ink-2">
                {isApple ? '⌘' : 'Ctrl'} K
              </kbd>{' '}
              to search this site.
            </p>
          </div>
        </div>
      </div>

      <div className="rule-t">
        <div className="shell flex flex-col gap-2 py-6 sm:flex-row sm:items-center sm:justify-between">
          <span className="folio">© {new Date().getFullYear()} DENEO.AI</span>
          {/* A colophon states facts about the artefact. These are derived. */}
          <span className="folio">
            {f.systems} systems · {f.features} features · {f.challenges} write-ups · Archivo &amp; JetBrains Mono
          </span>
        </div>
      </div>
    </footer>
  );
}
