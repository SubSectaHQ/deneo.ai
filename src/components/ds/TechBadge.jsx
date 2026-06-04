/**
 * DS: TechBadge
 *
 * Purpose: Small label for a technology, language, or tool.
 *          Used in stacks, cards, and detail pages.
 *
 * Color map: known techs get brand-appropriate colors automatically.
 *            Unknown techs fall back to the default muted style.
 *
 * Variants:
 *   default  — subtle bg, colored text for known techs
 *   mono     — monospaced, muted, uniform look
 *
 * States: default, hover (border intensifies slightly)
 * Mobile: inline pill, wraps naturally in flex-wrap
 * Animation: staggered fadeUp when rendered in a list (parent handles)
 * Spacing: px-2.5 py-1
 * Typography: text-xs font-mono
 */

const TECH_COLORS = {
  React:          '#61DAFB',
  TypeScript:     '#3178C6',
  JavaScript:     '#F7DF1E',
  'Node.js':      '#68A063',
  PostgreSQL:     '#336791',
  'C#':           '#9B4993',
  CSS:            '#264DE4',
  'Cloud infrastructure': '#00D4FF',
  Tailwind:       '#38B2AC',
  Python:         '#3572A5',
  'Next.js':      '#F0F4FF',
  Supabase:       '#3ECF8E',
  Firebase:       '#FFCA28',
  Redis:          '#DC382D',
};

export default function TechBadge({ tech, variant = 'default', className = '' }) {
  const color = TECH_COLORS[tech];

  if (variant === 'mono') {
    return (
      <span
        className={`text-xs font-mono text-[#94A3B8] px-2.5 py-1 rounded-md
                    border border-[rgba(59,130,246,0.12)] bg-[rgba(59,130,246,0.04)]
                    hover:border-[rgba(59,130,246,0.24)] transition-colors duration-200 ${className}`}
      >
        {tech}
      </span>
    );
  }

  return (
    <span
      className={`text-xs font-mono px-2.5 py-1 rounded-md
                  border transition-colors duration-200 ${className}`}
      style={
        color
          ? {
              color,
              background: `${color}14`,
              borderColor: `${color}30`,
            }
          : {
              color: '#94A3B8',
              background: 'rgba(59,130,246,0.04)',
              borderColor: 'rgba(59,130,246,0.12)',
            }
      }
    >
      {tech}
    </span>
  );
}