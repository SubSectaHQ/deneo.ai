/**
 * SystemArchitectureShowcase — an interactive, animated diagram of how a typical
 * system fits together. Data "packets" flow along the connections (SVG SMIL
 * animateMotion, so it's smooth and cross-browser), nodes are HTML cards inside
 * the SVG via <foreignObject>, and hovering a node lights up its paths and
 * explains it in plain English.
 *
 * Illustrative and truth-safe: generic functional roles, no invented specifics.
 */

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Globe, MonitorSmartphone, LockKeyhole, Cpu, ShieldCheck, Database, CreditCard, Mail,
} from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';

const NODES = {
  visitor: { label: 'Visitor', sub: 'the customer', x: 110, y: 270, icon: Globe, color: '#22D3EE', desc: 'Someone lands on the site — usually on their phone.' },
  web:     { label: 'Web App', sub: 'what they see', x: 330, y: 140, icon: MonitorSmartphone, color: '#60A5FA', desc: 'The interface they actually use — fast, clear, and built for mobile first.' },
  admin:   { label: 'Admin', sub: 'your control room', x: 330, y: 400, icon: LockKeyhole, color: '#A78BFA', desc: 'A private, login-only area for running the business behind the scenes.' },
  api:     { label: 'Server', sub: 'the logic', x: 540, y: 270, icon: Cpu, color: '#34D399', desc: 'The brain — it decides what is allowed and what happens next.' },
  auth:    { label: 'Security', sub: 'access control', x: 780, y: 110, icon: ShieldCheck, color: '#F472B6', desc: 'Confirms who someone is and exactly what they are allowed to do.' },
  db:      { label: 'Storage', sub: 'the records', x: 780, y: 270, icon: Database, color: '#38BDF8', desc: 'Where everything lives — kept safe, consistent, and never double-booked.' },
  pay:     { label: 'Payments', sub: 'getting paid', x: 780, y: 430, icon: CreditCard, color: '#FBBF24', desc: 'Takes payments securely and confirms them before anything ships.' },
  email:   { label: 'Automation', sub: 'auto follow-up', x: 540, y: 450, icon: Mail, color: '#2DD4BF', desc: 'Sends receipts and updates on its own, the moment they are needed.' },
};

const EDGES = [
  ['visitor', 'web'],
  ['visitor', 'admin'],
  ['web', 'api'],
  ['admin', 'api'],
  ['api', 'auth'],
  ['api', 'db'],
  ['api', 'pay'],
  ['api', 'email'],
  ['pay', 'email'],
];

const NW = 150;
const NH = 62;

const edgePath = (a, b) => {
  const dx = b.x - a.x;
  return `M ${a.x} ${a.y} C ${a.x + dx * 0.45} ${a.y}, ${a.x + dx * 0.55} ${b.y}, ${b.x} ${b.y}`;
};

export default function SystemArchitectureShowcase() {
  const [active, setActive] = useState(null);

  const neighbors = new Set();
  if (active) {
    EDGES.forEach(([f, t]) => {
      if (f === active) neighbors.add(t);
      if (t === active) neighbors.add(f);
    });
  }
  const nodeOn = (id) => !active || id === active || neighbors.has(id);
  const edgeOn = (f, t) => !active || f === active || t === active;

  const current = active ? NODES[active] : null;

  return (
    <section className="relative overflow-hidden px-6 py-28 md:px-12">
      <SectionHeading
        align="center"
        accent
        className="mb-14"
        eyebrow="Under the hood"
        title={<>How a system actually <span className="text-gradient">fits together</span></>}
        subtext="Every project is a set of moving parts working as one. Hover any piece to see what it does — and watch the data flow between them."
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-6xl"
      >
        <div className="relative">
          <div className="overflow-x-auto rounded-2xl border border-cyan-400/15 bg-[#070B18]/70 p-4 backdrop-blur-xl md:p-8">
          <svg
            viewBox="0 0 1000 540"
            role="img"
            aria-label="Diagram: a visitor uses the web app, which talks to a server connected to security, storage, payments, and automation, plus a private admin area."
            className="w-full"
            style={{ minWidth: 680 }}
          >
            <defs>
              <filter id="sa-glow" x="-60%" y="-60%" width="220%" height="220%">
                <feGaussianBlur stdDeviation="3" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Connections */}
            {EDGES.map(([f, t], i) => {
              const on = edgeOn(f, t);
              return (
                <path
                  key={`e-${i}`}
                  id={`sa-edge-${i}`}
                  d={edgePath(NODES[f], NODES[t])}
                  fill="none"
                  stroke={on ? 'rgba(0,212,255,0.5)' : 'rgba(59,130,246,0.12)'}
                  strokeWidth={on ? 1.5 : 1}
                  className="transition-all duration-300"
                />
              );
            })}

            {/* Flowing packets */}
            {EDGES.map(([f, t], i) => {
              const on = edgeOn(f, t);
              const dur = 2.6 + (i % 4) * 0.5;
              return (
                <circle
                  key={`p-${i}`}
                  r={on ? 3.4 : 2.4}
                  fill={NODES[t].color}
                  filter="url(#sa-glow)"
                  opacity={on ? 0.95 : 0.3}
                  className="transition-opacity duration-300"
                >
                  <animateMotion dur={`${dur}s`} begin={`-${(i * 0.7).toFixed(2)}s`} repeatCount="indefinite">
                    <mpath href={`#sa-edge-${i}`} />
                  </animateMotion>
                </circle>
              );
            })}

            {/* Nodes */}
            {Object.entries(NODES).map(([id, n]) => {
              const Icon = n.icon;
              const on = nodeOn(id);
              return (
                <foreignObject
                  key={id}
                  x={n.x - NW / 2}
                  y={n.y - NH / 2}
                  width={NW}
                  height={NH}
                  className="overflow-visible"
                >
                  <button
                    type="button"
                    tabIndex={0}
                    onMouseEnter={() => setActive(id)}
                    onMouseLeave={() => setActive(null)}
                    onFocus={() => setActive(id)}
                    onBlur={() => setActive(null)}
                    onClick={() => setActive((prev) => (prev === id ? null : id))}
                    aria-label={`${n.label} — ${n.desc}`}
                    aria-pressed={id === active}
                    className={`flex h-full w-full cursor-pointer items-center gap-3 rounded-xl border px-3 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring ${
                      on ? 'border-white/20 bg-[#0D1526]' : 'border-white/[0.08] bg-[#0A0F1E] opacity-40'
                    }`}
                    style={{ boxShadow: id === active ? `0 0 26px ${n.color}44` : 'none' }}
                  >
                    <span
                      aria-hidden="true"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                      style={{ background: `${n.color}1A`, border: `1px solid ${n.color}40` }}
                    >
                      <Icon className="h-4 w-4" style={{ color: n.color }} aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-black leading-tight text-white">{n.label}</span>
                      <span className="block truncate font-mono text-[9px] uppercase tracking-widest text-[#64748B]">{n.sub}</span>
                    </span>
                  </button>
                </foreignObject>
              );
            })}
          </svg>
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-4 left-4 w-8 rounded-l-2xl bg-gradient-to-r from-[#070B18] to-transparent md:hidden"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-4 right-4 w-8 rounded-r-2xl bg-gradient-to-l from-[#070B18] to-transparent md:hidden"
          />
        </div>

        {/* Caption */}
        <div className="mt-6 flex min-h-[3rem] items-center justify-center px-4 text-center">
          {current ? (
            <p className="text-[#CBD5E1]">
              <span className="font-bold text-white">{current.label}</span> — {current.desc}
            </p>
          ) : (
            <p className="font-mono text-xs uppercase tracking-widest text-[#475569]">
              Hover any part to see what it does
            </p>
          )}
        </div>
      </motion.div>
    </section>
  );
}
