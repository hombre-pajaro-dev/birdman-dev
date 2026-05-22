/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          bg:         '#0E1320',
          surface:    '#161C2E',
          'surface-hi': '#1F2640',
          ink:        '#A1C0DB',
          'ink-deep': '#6F8AAB',
          'ink-pale': '#C9D9E9',
          twilight:   '#766187',
          fg:         '#EDE6E0',
          'fg-muted': '#A89F9A',
          'fg-subtle':'#6E6862',
          border:     '#2A2F44',
          sunset:     '#E97D4D',
          'sunset-dim':'#8C4A2D',
        },
      },
      fontFamily: {
        mono:  ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
        serif: ['Source Serif 4', 'Source Serif Pro', 'Georgia', 'serif'],
      },
    },
  },
};
