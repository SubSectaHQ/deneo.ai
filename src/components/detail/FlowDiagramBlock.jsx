import { motion } from 'framer-motion';

const NODE_TYPE_STYLES = {
  input: 'border-electric-blue text-electric-blue bg-[rgba(59,130,246,0.08)]',
  process: 'border-[rgba(59,130,246,0.3)] text-white bg-[#070B18]',
  output: 'border-cyan-accent text-cyan-accent bg-[rgba(0,212,255,0.06)]',
  storage: 'border-[rgba(139,92,246,0.4)] text-purple-400 bg-[rgba(139,92,246,0.06)]',
  ai: 'border-[rgba(0,212,255,0.5)] text-cyan-accent bg-[rgba(0,212,255,0.08)]',
};

function FlowNode({ node, index }) {
  const style = NODE_TYPE_STYLES[node.type] || NODE_TYPE_STYLES.process;
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className={`relative px-4 py-3 rounded-lg border font-mono text-xs tracking-wide ${style} min-w-[120px] text-center`}
    >
      <div className="text-[9px] opacity-60 mb-0.5 uppercase tracking-widest">{node.type}</div>
      <div className="font-semibold">{node.label}</div>
    </motion.div>
  );
}

function FlowConnector() {
  return (
    <div className="flex items-center justify-center px-2">
      <div className="flex items-center gap-0">
        <div className="w-6 h-px bg-gradient-to-r from-[rgba(59,130,246,0.3)] to-[rgba(0,212,255,0.5)]" />
        <div className="w-0 h-0 border-t-[3px] border-t-transparent border-b-[3px] border-b-transparent border-l-[4px] border-l-cyan-accent/50" />
      </div>
    </div>
  );
}

const DEFAULT_NODES = [
  { id: '1', label: 'Input Layer', type: 'input' },
  { id: '2', label: 'Processing Engine', type: 'process' },
  { id: '3', label: 'AI Core', type: 'ai' },
  { id: '4', label: 'Data Store', type: 'storage' },
  { id: '5', label: 'Output API', type: 'output' },
];

export default function FlowDiagramBlock({ nodes, title = 'System Architecture Flow' }) {
  const displayNodes = nodes && nodes.length > 0 ? nodes : DEFAULT_NODES;

  return (
    <div className="system-panel p-6">
      <div className="flex items-center gap-2 mb-6">
        <div className="w-1 h-4 bg-gradient-to-b from-electric-blue to-cyan-accent rounded-full" />
        <span className="font-mono text-[11px] text-[#475569] tracking-widest uppercase">{title}</span>
      </div>

      {/* Flow diagram - horizontal on desktop, vertical on mobile */}
      <div className="overflow-x-auto">
        <div className="flex flex-col md:flex-row items-center gap-0 md:gap-0 min-w-max mx-auto py-2">
          {displayNodes.map((node, i) => (
            <div key={node.id} className="flex flex-col md:flex-row items-center">
              <FlowNode node={node} index={i} />
              {i < displayNodes.length - 1 && (
                <>
                  {/* Desktop: horizontal arrow */}
                  <div className="hidden md:block">
                    <FlowConnector />
                  </div>
                  {/* Mobile: vertical arrow */}
                  <div className="md:hidden w-px h-4 bg-gradient-to-b from-electric-blue/40 to-cyan-accent/40 my-1" />
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}