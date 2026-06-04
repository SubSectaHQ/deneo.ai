import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import NodeTooltip from './NodeTooltip';

const NODES = [
  {
    id: 'ticketing',
    label: 'Can I Ticket',
    sublabel: 'Ticketing Platform',
    status: 'online',
    x: 50, y: 20,
    version: 'Live',
    throughput: '—',
    latency: '—',
    tech: ['Next.js', 'PostgreSQL', 'Stripe'],
    desc: 'A ticketing platform for live events — seat selection, payments, and order management. Built to handle concurrent bookings without overselling.',
    color: '#3B82F6',
  },
  {
    id: 'scanner',
    label: 'CaniScan',
    sublabel: 'Check-in & Access Control',
    status: 'online',
    x: 82, y: 38,
    version: 'Live',
    throughput: '—',
    latency: '—',
    tech: ['React PWA', 'Node.js', 'PostgreSQL'],
    desc: 'Offline-first check-in system for events. Validates tickets locally and syncs to the server when connectivity returns.',
    color: '#00D4FF',
  },
  {
    id: 'subsecta',
    label: 'SubSecta',
    sublabel: 'Music & Arts Platform',
    status: 'development',
    x: 75, y: 72,
    version: 'In Development',
    throughput: '—',
    latency: '—',
    tech: ['React', 'Node.js', 'PostgreSQL'],
    desc: 'Music and arts community platform — social profiles, venue and event management, Open Decks DJ system, and artist submission tools.',
    color: '#8B5CF6',
  },
  {
    id: 'chookshed',
    label: 'ChookShed Studios',
    sublabel: 'Studio Management',
    status: 'development',
    x: 25, y: 75,
    version: 'In Development',
    throughput: '—',
    latency: '—',
    tech: ['React', 'Node.js', 'PostgreSQL'],
    desc: 'Photography studio management platform — bookings, client portals, proof galleries, secure delivery, and digital storefront.',
    color: '#F59E0B',
  },
  {
    id: 'msgains',
    label: 'MSGAINS Fitness',
    sublabel: 'Coaching Platform',
    status: 'development',
    x: 15, y: 42,
    version: 'In Development',
    throughput: '—',
    latency: '—',
    tech: ['React', 'Node.js', 'PostgreSQL'],
    desc: 'Fitness coaching and client management platform — coaching workflows, digital products, progress tracking, and community features.',
    color: '#10B981',
  },
  {
    id: 'rugby',
    label: 'Rugby League Takeover',
    sublabel: 'Sports Community',
    status: 'development',
    x: 50, y: 52,
    version: 'In Development',
    throughput: '—',
    latency: '—',
    tech: ['React', 'Node.js', 'PostgreSQL'],
    desc: 'Community and event platform for a live sports experience brand — events, engagement, and future ticketing.',
    color: '#3B82F6',
  },
];

const EDGES = [
  { from: 'ticketing', to: 'scanner' },
  { from: 'ticketing', to: 'subsecta' },
  { from: 'scanner', to: 'chookshed' },
  { from: 'chookshed', to: 'msgains' },
  { from: 'subsecta', to: 'rugby' },
  { from: 'rugby', to: 'ticketing' },
  { from: 'msgains', to: 'rugby' },
  { from: 'scanner', to: 'subsecta' },
];

const STATUS_CONFIG = {
  online: { color: '#10B981', label: 'LIVE', pulse: true },
  development: { color: '#F59E0B', label: 'IN PROGRESS', pulse: true },
  concept: { color: '#6366F1', label: 'CONCEPT', pulse: false },
};

// Animated particle along a line
function DataParticle({ x1, y1, x2, y2, delay, duration }) {
  return (
    <motion.circle
      r={1.5}
      fill="#00D4FF"
      opacity={0.7}
      initial={{ offsetDistance: '0%', opacity: 0 }}
      animate={{ opacity: [0, 0.8, 0.8, 0] }}
      transition={{ duration, delay, repeat: Infinity, ease: 'linear' }}
    >
      <animateMotion
        dur={`${duration}s`}
        begin={`${delay}s`}
        repeatCount="indefinite"
        path={`M${x1},${y1} L${x2},${y2}`}
      />
    </motion.circle>
  );
}

export default function SystemTopology() {
  const [hoveredNode, setHoveredNode] = useState(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const svgRef = useRef(null);
  const containerRef = useRef(null);

  const getNodePos = useCallback((node, w, h) => ({
    x: (node.x / 100) * w,
    y: (node.y / 100) * h,
  }), []);

  const [dims, setDims] = useState({ w: 600, h: 360 });

  useEffect(() => {
    if (!containerRef.current) return;
    const ro = new ResizeObserver(entries => {
      const { width, height } = entries[0].contentRect;
      setDims({ w: width, h: height });
    });
    ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, []);

  const handleNodeHover = (node, e) => {
    const rect = containerRef.current?.getBoundingClientRect();
    const svgRect = svgRef.current?.getBoundingClientRect();
    if (!rect || !svgRect) return;
    setHoveredNode(node);
    const nx = (node.x / 100) * dims.w;
    const ny = (node.y / 100) * dims.h;
    setTooltipPos({ x: nx, y: ny });
  };

  return (
    <div ref={containerRef} className="relative w-full" style={{ height: '380px' }}>
      <svg
        ref={svgRef}
        width="100%"
        height="100%"
        className="absolute inset-0"
        viewBox={`0 0 ${dims.w} ${dims.h}`}
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <filter id="glow-blue">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <filter id="glow-node">
            <feGaussianBlur stdDeviation="6" result="coloredBlur" />
            <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {/* Connection lines */}
        {EDGES.map((edge, i) => {
          const fromNode = NODES.find(n => n.id === edge.from);
          const toNode = NODES.find(n => n.id === edge.to);
          if (!fromNode || !toNode) return null;
          const p1 = getNodePos(fromNode, dims.w, dims.h);
          const p2 = getNodePos(toNode, dims.w, dims.h);
          const isActive = hoveredNode?.id === edge.from || hoveredNode?.id === edge.to;
          return (
            <g key={i}>
              <line
                x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y}
                stroke={isActive ? 'rgba(0,212,255,0.4)' : 'rgba(59,130,246,0.15)'}
                strokeWidth={isActive ? 1.5 : 0.75}
                strokeDasharray="4 6"
                style={{ transition: 'stroke 0.3s, stroke-width 0.3s' }}
              />
              {/* Flowing particles */}
              <DataParticle
                x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y}
                delay={i * 0.7}
                duration={2.5 + (i % 3) * 0.8}
              />
              <DataParticle
                x1={p2.x} y1={p2.y} x2={p1.x} y2={p1.y}
                delay={i * 0.7 + 1.3}
                duration={3 + (i % 3) * 0.6}
              />
            </g>
          );
        })}

        {/* Nodes */}
        {NODES.map((node) => {
          const pos = getNodePos(node, dims.w, dims.h);
          const status = STATUS_CONFIG[node.status];
          const isHovered = hoveredNode?.id === node.id;
          return (
            <g
              key={node.id}
              style={{ cursor: 'pointer' }}
              onMouseEnter={(e) => handleNodeHover(node, e)}
              onMouseLeave={() => setHoveredNode(null)}
            >
              {/* Outer pulse ring */}
              {status.pulse && (
                <motion.circle
                  cx={pos.x} cy={pos.y} r={22}
                  fill="none"
                  stroke={node.color}
                  strokeWidth={0.75}
                  animate={{ r: [18, 28], opacity: [0.4, 0] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: 'easeOut', delay: NODES.indexOf(node) * 0.4 }}
                />
              )}

              {/* Glow background */}
              <circle
                cx={pos.x} cy={pos.y} r={isHovered ? 20 : 16}
                fill={node.color}
                opacity={isHovered ? 0.15 : 0.08}
                filter="url(#glow-node)"
                style={{ transition: 'r 0.2s, opacity 0.2s' }}
              />

              {/* Node ring */}
              <circle
                cx={pos.x} cy={pos.y} r={14}
                fill="#070B18"
                stroke={isHovered ? node.color : `${node.color}60`}
                strokeWidth={isHovered ? 1.5 : 1}
                style={{ transition: 'stroke 0.2s, stroke-width 0.2s' }}
              />

              {/* Status dot */}
              <circle
                cx={pos.x} cy={pos.y} r={4}
                fill={status.color}
                opacity={0.9}
                filter="url(#glow-blue)"
              />

              {/* Label */}
              <text
                x={pos.x} y={pos.y + 26}
                textAnchor="middle"
                fill={isHovered ? '#F0F4FF' : '#94A3B8'}
                fontSize="9"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="600"
                letterSpacing="0.08em"
                style={{ transition: 'fill 0.2s', userSelect: 'none' }}
              >
                {node.label.toUpperCase()}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Floating tooltip panel */}
      <AnimatePresence>
        {hoveredNode && (
          <NodeTooltip
            node={hoveredNode}
            pos={tooltipPos}
            containerDims={dims}
            statusConfig={STATUS_CONFIG}
          />
        )}
      </AnimatePresence>
    </div>
  );
}