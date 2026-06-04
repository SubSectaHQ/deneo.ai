/**
 * DS: Button
 *
 * Purpose: Primary interactive call-to-action element.
 *
 * Variants:
 *   primary  — gradient blue→cyan fill, dark text, strong glow
 *   outline  — transparent bg, cyan border, cyan text
 *   ghost    — no border, muted text, subtle hover
 *   danger   — red tint for destructive actions
 *
 * States: default, hover, active (scale down), disabled (opacity-30)
 * Mobile: full-width option via `block` prop
 * Animation: scale on hover/tap via Framer Motion
 * Spacing: px-6 py-3 (md), px-4 py-2 (sm), px-8 py-4 (lg)
 * Typography: font-mono, text-xs, tracking-widest, uppercase
 */

import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const VARIANTS = {
  primary: [
    'bg-gradient-to-r from-[#3B82F6] to-[#00D4FF]',
    'text-[#050A14] font-bold',
    'shadow-[0_0_20px_rgba(59,130,246,0.3)]',
    'hover:shadow-[0_0_20px_rgba(0,212,255,0.35)]',
    'hover:from-[#00D4FF] hover:to-[#3B82F6]',
    'disabled:opacity-30 disabled:cursor-not-allowed',
  ].join(' '),

  outline: [
    'bg-transparent',
    'text-[#00D4FF]',
    'border border-[rgba(0,212,255,0.4)]',
    'hover:bg-[rgba(0,212,255,0.08)] hover:shadow-[0_0_20px_rgba(0,212,255,0.25)]',
    'disabled:opacity-30 disabled:cursor-not-allowed',
  ].join(' '),

  ghost: [
    'bg-transparent',
    'text-[#94A3B8]',
    'border border-transparent',
    'hover:text-white hover:border-[rgba(59,130,246,0.3)]',
    'disabled:opacity-30 disabled:cursor-not-allowed',
  ].join(' '),

  danger: [
    'bg-transparent',
    'text-[#EF4444]',
    'border border-[rgba(239,68,68,0.3)]',
    'hover:bg-[rgba(239,68,68,0.08)]',
    'disabled:opacity-30 disabled:cursor-not-allowed',
  ].join(' '),
};

const SIZES = {
  sm: 'px-4 py-2 text-[10px] gap-1.5',
  md: 'px-6 py-3 text-[11px] gap-2',
  lg: 'px-8 py-4 text-xs    gap-2',
};

export default function Button({
  label,
  to,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  icon = true,
  block = false,
  disabled = false,
  type = 'button',
  className = '',
  children,
}) {
  const base = [
    'inline-flex items-center justify-center rounded-md',
    'font-mono tracking-widest uppercase',
    'transition-all duration-200 cursor-pointer select-none',
    block ? 'w-full' : '',
    SIZES[size],
    VARIANTS[variant],
    className,
  ].join(' ');

  const inner = (
    <motion.span
      whileHover={disabled ? {} : { scale: 1.02 }}
      whileTap={disabled ? {} : { scale: 0.97 }}
      className={base}
    >
      {children || label}
      {icon && <ArrowRight className="w-3 h-3 flex-shrink-0" />}
    </motion.span>
  );

  if (to) return <Link to={to} className={block ? 'block' : 'inline-block'}>{inner}</Link>;
  if (href) return <a href={href} target="_blank" rel="noopener noreferrer" className={block ? 'block' : 'inline-block'}>{inner}</a>;
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={block ? 'block w-full' : 'inline-block'}>
      {inner}
    </button>
  );
}