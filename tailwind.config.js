/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "var(--color-bg)",
        panel: "var(--color-panel)",
        raised: "var(--color-raised)",
        line: "var(--color-border)",
        accent: "var(--color-accent)",
        "accent-hover": "var(--color-accent-hover)",
        foreground: "var(--color-text)",
        muted: "var(--color-muted)",
        success: "var(--color-success)",
        danger: "var(--color-error)",
      },
    },
  },
  plugins: [],
};
