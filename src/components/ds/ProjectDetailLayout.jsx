/**
 * DS: ProjectDetailLayout
 *
 * Purpose: Standardised two-column detail page layout shell.
 *          Left: narrative + content. Right: metadata sidebar.
 *          Below: full-width supplementary content slots.
 *
 * Slots:
 *   header      — hero area (title, status, tags)
 *   narrative   — main description panel
 *   sidebar     — tech stack, metrics, metadata
 *   diagram     — architecture flow diagram (full-width)
 *   children    — any additional full-width content
 *
 * Mobile: single column, sidebar moves below narrative
 * Animation: section panels stagger in on mount
 * Spacing: pt-28 to clear navbar, pb-32
 */

import { motion } from 'framer-motion';
import AnimatedGrid from './AnimatedGrid';

export default function ProjectDetailLayout({
  header,
  narrative,
  sidebar,
  diagram,
  children,
}) {
  return (
    <div className="min-h-screen pt-28 pb-32 relative">
      <AnimatedGrid variant="sparse" opacity={0.2} />

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Page header */}
        {header && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            {header}
          </motion.div>
        )}

        {/* Two-column layout */}
        {(narrative || sidebar) && (
          <div className="grid lg:grid-cols-[1fr_320px] gap-8 mb-10">
            {narrative && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.5 }}
              >
                {narrative}
              </motion.div>
            )}
            {sidebar && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.5 }}
                className="space-y-5"
              >
                {sidebar}
              </motion.div>
            )}
          </div>
        )}

        {/* Full-width diagram */}
        {diagram && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.5 }}
            className="mb-10"
          >
            {diagram}
          </motion.div>
        )}

        {/* Additional content */}
        {children}
      </div>
    </div>
  );
}