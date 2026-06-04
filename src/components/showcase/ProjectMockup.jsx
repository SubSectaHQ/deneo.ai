import { motion } from 'framer-motion';

/**
 * ProjectMockup: Generic product preview frame
 * Shows a realistic product screenshot or mockup
 */

export default function ProjectMockup({ children, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`relative rounded-xl overflow-hidden border border-[rgba(255,255,255,0.08)] bg-gradient-to-br from-[#0D1526] to-[#070B18] shadow-2xl ${className}`}
    >
      {/* Glass overlay effect */}
      <div className="absolute inset-0 bg-gradient-to-t from-[rgba(0,0,0,0.4)] to-transparent pointer-events-none" />
      
      {/* Content */}
      <div className="relative">
        {children}
      </div>
    </motion.div>
  );
}