/** @type {import('tailwindcss').Config} */
// Every colour and font resolves to a CSS token declared in src/index.css (:root).
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--bg) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        "surface-2": "rgb(var(--surface-2) / <alpha-value>)",
        line: "var(--line)",
        "line-strong": "var(--line-strong)",
        ink: "rgb(var(--text) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        faint: "rgb(var(--faint) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
        "accent-ink": "rgb(var(--accent-ink) / <alpha-value>)",
        ok: "rgb(var(--ok) / <alpha-value>)",
        warn: "rgb(var(--warn) / <alpha-value>)",
        danger: "rgb(var(--danger) / <alpha-value>)",
        tint: {
          blue: "rgb(var(--tint-blue) / <alpha-value>)",
          mint: "rgb(var(--tint-mint) / <alpha-value>)",
          peach: "rgb(var(--tint-peach) / <alpha-value>)",
          lilac: "rgb(var(--tint-lilac) / <alpha-value>)",
          sun: "rgb(var(--tint-sun) / <alpha-value>)",
        },
        // Restaurant product screens (their own palette, distinct from the site chrome)
        rms: {
          ivory: "rgb(var(--rms-ivory) / <alpha-value>)",
          paper: "rgb(var(--rms-paper) / <alpha-value>)",
          forest: "rgb(var(--rms-forest) / <alpha-value>)",
          deep: "rgb(var(--rms-deep) / <alpha-value>)",
          terracotta: "rgb(var(--rms-terracotta) / <alpha-value>)",
          gold: "rgb(var(--rms-gold) / <alpha-value>)",
          sage: "rgb(var(--rms-sage) / <alpha-value>)",
          ink: "rgb(var(--rms-ink) / <alpha-value>)",
          mute: "rgb(var(--rms-mute) / <alpha-value>)",
          rule: "var(--rms-rule)",
        },
      },
      fontFamily: {
        display: "var(--font-display)",
        sans: "var(--font-body)",
        mono: "var(--font-mono)",
      },
      maxWidth: {
        page: "var(--page)",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};
