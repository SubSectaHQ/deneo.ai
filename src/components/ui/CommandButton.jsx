import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function CommandButton({
  label,
  to,
  onClick,
  variant = 'primary', // 'primary' | 'ghost' | 'outline'
  icon = true,
  size = 'md',
  className = '',
  type = 'button',
  disabled = false,
}) {
  const sizeClasses = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-xs',
    lg: 'px-8 py-4 text-sm',
  };

  const variantClasses = {
    primary: [
      'bg-gradient-to-r from-electric-blue to-cyan-accent',
      'text-navy-deep font-bold',
      'shadow-glow-blue hover:shadow-glow-cyan',
      'hover:from-cyan-accent hover:to-electric-blue',
    ].join(' '),
    ghost: [
      'bg-transparent',
      'text-[#94A3B8] hover:text-white',
      'border border-transparent hover:border-[rgba(59,130,246,0.3)]',
    ].join(' '),
    outline: [
      'bg-transparent',
      'text-cyan-accent',
      'border border-[rgba(0,212,255,0.4)]',
      'hover:bg-[rgba(0,212,255,0.08)] hover:shadow-glow-cyan',
    ].join(' '),
  };

  const inner = (
    <motion.span
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`
        inline-flex items-center gap-2 rounded-md font-mono tracking-widest uppercase
        transition-all duration-200
        ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}
        ${sizeClasses[size]}
        ${variantClasses[variant]}
        ${className}
      `}
    >
      {label}
      {icon && <ArrowRight className="w-3 h-3" />}
    </motion.span>
  );

  if (to) return <Link to={to}>{inner}</Link>;
  return (
    <button type={type} onClick={onClick} disabled={disabled}>
      {inner}
    </button>
  );
}