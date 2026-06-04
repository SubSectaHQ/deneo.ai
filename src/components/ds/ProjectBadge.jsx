/**
 * DS: ProjectBadge
 *
 * Purpose: A compact pill identifying a project by name + brand color.
 *          Used inside cards, detail pages, and timeline items.
 *
 * Variants:
 *   filled  — semi-transparent color fill + border
 *   outline — border only
 *   ghost   — no border, just color text
 *
 * States: default, hover (border intensifies)
 * Mobile: same — pill is always inline
 * Animation: none (static label)
 * Spacing: px-2.5 py-1
 * Typography: font-mono text-[10px] tracking-wider bold
 */

export default function ProjectBadge({
  name,
  color = '#3B82F6',
  variant = 'filled',
  className = '',
}) {
  const base = 'inline-flex items-center font-mono text-[10px] tracking-wider font-bold px-2.5 py-1 rounded-full transition-all duration-200';

  const styles = {
    filled: {
      background: `${color}18`,
      border: `1px solid ${color}30`,
      color,
    },
    outline: {
      background: 'transparent',
      border: `1px solid ${color}50`,
      color,
    },
    ghost: {
      background: 'transparent',
      border: '1px solid transparent',
      color,
    },
  };

  return (
    <span
      className={`${base} ${className}`}
      style={styles[variant]}
    >
      {name}
    </span>
  );
}