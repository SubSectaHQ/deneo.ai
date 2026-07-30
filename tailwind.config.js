/** @type {import('tailwindcss').Config} */
/**
 * DENEO.AI — "The Register".
 *
 * The old config carried a navy/electric-blue/cyan palette, glow shadows and
 * aurora keyframes. All of it is gone: those were the design. What remains is
 * deliberately austere, because the system separates surfaces with hairline
 * rules and ground shifts rather than colour and light.
 *
 * Radius is 0 across the board. If you find yourself wanting a rounded corner,
 * the answer is a rule.
 */
module.exports = {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
    extend: {
      borderRadius: {
        none: '0',
        sm: '0',
        DEFAULT: '0',
        md: '0',
        lg: '0',
        xl: '0',
        '2xl': '0',
        '3xl': '0',
        full: '9999px', // only for genuinely circular things: dots, avatars
      },
      colors: {
        // ── The register palette ─────────────────────────────────────────────
        ground: {
          DEFAULT: 'var(--ground)',
          raised: 'var(--ground-raised)',
          inset: 'var(--ground-inset)',
        },
        ink: {
          DEFAULT: 'var(--ink)',
          2: 'var(--ink-2)',
          3: 'var(--ink-3)',
        },
        signal: {
          DEFAULT: 'var(--signal)',
          hi: 'var(--signal-hi)',
        },
        status: {
          live: 'var(--status-live)',
          active: 'var(--status-active)',
          concept: 'var(--status-concept)',
        },
        rule: {
          DEFAULT: 'var(--rule)',
          strong: 'var(--rule-strong)',
          faint: 'var(--rule-faint)',
        },

        // ── shadcn tokens, still consumed by the admin area ─────────────────
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: { DEFAULT: 'hsl(var(--card))', foreground: 'hsl(var(--card-foreground))' },
        popover: { DEFAULT: 'hsl(var(--popover))', foreground: 'hsl(var(--popover-foreground))' },
        primary: { DEFAULT: 'hsl(var(--primary))', foreground: 'hsl(var(--primary-foreground))' },
        secondary: { DEFAULT: 'hsl(var(--secondary))', foreground: 'hsl(var(--secondary-foreground))' },
        muted: { DEFAULT: 'hsl(var(--muted))', foreground: 'hsl(var(--muted-foreground))' },
        accent: { DEFAULT: 'hsl(var(--accent))', foreground: 'hsl(var(--accent-foreground))' },
        destructive: { DEFAULT: 'hsl(var(--destructive))', foreground: 'hsl(var(--destructive-foreground))' },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        chart: {
          1: 'hsl(var(--chart-1))', 2: 'hsl(var(--chart-2))', 3: 'hsl(var(--chart-3))',
          4: 'hsl(var(--chart-4))', 5: 'hsl(var(--chart-5))',
        },
        sidebar: {
          DEFAULT: 'hsl(var(--sidebar-background))',
          foreground: 'hsl(var(--sidebar-foreground))',
          primary: 'hsl(var(--sidebar-primary))',
          'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
          accent: 'hsl(var(--sidebar-accent))',
          'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
          border: 'hsl(var(--sidebar-border))',
          ring: 'hsl(var(--sidebar-ring))',
        },
      },
      fontFamily: {
        // One family. Hierarchy comes from size, width and weight — not from
        // pairing a serif against a sans.
        sans: ['Archivo', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Archivo', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        heading: ['Archivo', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['Archivo', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        folio: ['0.6875rem', { lineHeight: '1', letterSpacing: '0.18em' }],
        '2xs': ['0.6875rem', { lineHeight: '1rem' }],
      },
      spacing: {
        rail: 'var(--rail)',
        18: '4.5rem',
        22: '5.5rem',
        26: '6.5rem',
        30: '7.5rem',
      },
      maxWidth: {
        measure: 'var(--measure)',
      },
      // Deliberately no glow shadows. Surfaces are separated by rules.
      boxShadow: {
        none: 'none',
      },
      transitionTimingFunction: {
        register: 'cubic-bezier(0.2, 0, 0, 1)',
      },
      keyframes: {
        'accordion-down': { from: { height: '0' }, to: { height: 'var(--radix-accordion-content-height)' } },
        'accordion-up': { from: { height: 'var(--radix-accordion-content-height)' }, to: { height: '0' } },
        'rule-draw': { from: { transform: 'scaleX(0)' }, to: { transform: 'scaleX(1)' } },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'rule-draw': 'rule-draw 500ms cubic-bezier(0.2, 0, 0, 1) both',
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
