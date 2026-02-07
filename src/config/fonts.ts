/**
 * List of available font names (visit the url `/settings/appearance`).
 * This array is used to generate dynamic font classes (e.g., `font-inter`, `font-manrope`).
 *
 * 📝 How to Add a New Font (Tailwind v4+):
 * 1. Add the font name here.
 * 2. Update the `<link>` tag in 'index.html' to include the new font from Google Fonts (or any other source).
 * 3. Add the new font family to 'index.css' using the `@theme inline` and `font-family` CSS variable.
 *
 * Example:
 * fonts.ts           → Add 'roboto' to this array.
 * index.html         → Add Google Fonts link for Roboto.
 * index.css          → Add the new font in the CSS, e.g.:
 *   @theme inline {
 *      // ... other font families
 *      --font-roboto: 'Roboto', var(--font-sans);
 *   }
 */
export const fonts = [
  'inter', // Modern, clean, excellent readability
  'manrope', // Geometric, professional for headings
  'poppins', // Geometric sans-serif, contemporary
  'roboto', // Android standard, highly readable
  'open-sans', // Humanist, very legible
  'lato', // Corporate, stable feel
  'system', // Native system fonts for performance
] as const

export const fontMetadata = {
  inter: {
    category: 'sans-serif',
    bestFor: ['ui', 'body', 'interface'],
    description: 'Modern geometric sans-serif, excellent for UI',
  },
  manrope: {
    category: 'sans-serif',
    bestFor: ['headings', 'display'],
    description: 'Geometric with open terminals, great for headings',
  },
  poppins: {
    category: 'sans-serif',
    bestFor: ['modern', 'creative', 'headings'],
    description: 'Geometric sans-serif, very contemporary',
  },
  roboto: {
    category: 'sans-serif',
    bestFor: ['body', 'corporate', 'consistent'],
    description: 'Neo-grotesque, very readable across sizes',
  },
  'open-sans': {
    category: 'sans-serif',
    bestFor: ['body', 'accessible', 'corporate'],
    description: 'Humanist sans-serif, optimized for readability',
  },
  lato: {
    category: 'sans-serif',
    bestFor: ['corporate', 'stable', 'professional'],
    description: 'Semi-serif details, serious and stable feel',
  },
  system: {
    category: 'system',
    bestFor: ['performance', 'native', 'consistency'],
    description: 'Native system fonts for best performance',
  },
} as const
