/**
 * DESIGN TOKENS DOCUMENTATION
 * ========================================
 * 
 * This file serves as documentation for the design system tokens
 * used throughout the MikroBill Admin Dashboard.
 * 
 * All tokens follow the OKLCH color space for better accessibility
 * and use CSS custom properties for dynamic theming.
 */

// ============================================
// TYPOGRAPHY TOKENS
// ============================================

/**
 * FONT SCALE SYSTEM
 * 
 * Uses perfect fourth ratio (1.25) for harmonious scaling
 * Fluid typography ensures optimal readability across devices
 * 
 * Scale: xs → sm → base → lg → xl → 2xl → 3xl
 * Ratio: 1:1.25 (each step is 1.25x larger)
 */

export const fontTokens = {
  // Font sizes with responsive behavior
  xs: 'var(--font-xs)',      // ~11px at 16px base
  sm: 'var(--font-sm)',      // ~12px at 16px base  
  base: 'var(--font-base)',  // 14-16px (responsive)
  lg: 'var(--font-lg)',      // ~18px at 16px base
  xl: 'var(--font-xl)',      // ~22px at 16px base
  '2xl': 'var(--font-2xl)',  // ~28px at 16px base
  '3xl': 'var(--font-3xl)',  // ~35px at 16px base
  
  // Heading sizes (more semantic)
  h1: 'var(--font-h1)',      // 24-44px (responsive)
  h2: 'var(--font-h2)',      // 20-34px (responsive)
  h3: 'var(--font-h3)',      // 18-26px (responsive)
  h4: 'var(--font-h4)',      // 16-22px (responsive)
  
  // Line heights for different contexts
  'height-tight': 'var(--line-height-tight)',    // 1.2 - headings
  'height-normal': 'var(--line-height-normal)',  // 1.4 - UI elements
  'height-relaxed': 'var(--line-height-relaxed)', // 1.6 - body text
  'height-loose': 'var(--line-height-loose)',     // 1.8 - long form
  
  // Font weights
  light: 'var(--font-weight-light)',     // 300
  normal: 'var(--font-weight-normal)',   // 400
  medium: 'var(--font-weight-medium)',   // 500
  semibold: 'var(--font-weight-semibold)', // 600
  bold: 'var(--font-weight-bold)',       // 700
  
  // Letter spacing
  'spacing-tight': 'var(--letter-spacing-tight)',   // -0.025em
  'spacing-normal': 'var(--letter-spacing-normal)', // 0
  'spacing-wide': 'var(--letter-spacing-wide)',     // 0.025em
  'spacing-wider': 'var(--letter-spacing-wider)',   // 0.05em
} as const;

// ============================================
// COLOR TOKENS
// ============================================

/**
 * COLOR SYSTEM
 * 
 * Uses OKLCH color space for:
 * - Better perceptual uniformity
 * - Improved accessibility
 * - Consistent lightness perception
 * 
 * Each color has light/dark variants with proper contrast ratios
 */

export const colorTokens = {
  // Core semantic colors
  background: 'var(--background)',
  foreground: 'var(--foreground)',
  card: 'var(--card)',
  'card-foreground': 'var(--card-foreground)',
  popover: 'var(--popover)',
  'popover-foreground': 'var(--popover-foreground)',
  
  // Interactive colors
  primary: 'var(--primary)',
  'primary-foreground': 'var(--primary-foreground)',
  secondary: 'var(--secondary)',
  'secondary-foreground': 'var(--secondary-foreground)',
  muted: 'var(--muted)',
  'muted-foreground': 'var(--muted-foreground)',
  accent: 'var(--accent)',
  'accent-foreground': 'var(--accent-foreground)',
  
  // Semantic colors
  destructive: 'var(--destructive)',
  warning: 'var(--warning)',
  success: 'var(--success)',
  info: 'var(--info)',
  
  // UI elements
  border: 'var(--border)',
  input: 'var(--input)',
  ring: 'var(--ring)',
  
  // Chart colors (optimized for accessibility)
  'chart-1': 'var(--chart-1)',
  'chart-2': 'var(--chart-2)',
  'chart-3': 'var(--chart-3)',
  'chart-4': 'var(--chart-4)',
  'chart-5': 'var(--chart-5)',
  
  // Sidebar specific
  sidebar: 'var(--sidebar)',
  'sidebar-foreground': 'var(--sidebar-foreground)',
  'sidebar-primary': 'var(--sidebar-primary)',
  'sidebar-primary-foreground': 'var(--sidebar-primary-foreground)',
  'sidebar-accent': 'var(--sidebar-accent)',
  'sidebar-accent-foreground': 'var(--sidebar-accent-foreground)',
  'sidebar-border': 'var(--sidebar-border)',
  'sidebar-ring': 'var(--sidebar-ring)',
} as const;

// ============================================
// SPACING TOKENS
// ============================================

/**
 * SPACING SYSTEM
 * 
 * 8px base unit with fractional values for fine control
 * Consistent spacing creates visual hierarchy
 */

export const spacingTokens = {
  // Basic spacing values
  0: 'var(--spacing-0)',
  px: 'var(--spacing-px)',
  0.5: 'var(--spacing-0-5)',
  1: 'var(--spacing-1)',
  1.5: 'var(--spacing-1-5)',
  2: 'var(--spacing-2)',
  2.5: 'var(--spacing-2-5)',
  3: 'var(--spacing-3)',
  3.5: 'var(--spacing-3-5)',
  4: 'var(--spacing-4)',
  5: 'var(--spacing-5)',
  6: 'var(--spacing-6)',
  7: 'var(--spacing-7)',
  8: 'var(--spacing-8)',
  10: 'var(--spacing-10)',
  12: 'var(--spacing-12)',
  16: 'var(--spacing-16)',
  20: 'var(--spacing-20)',
  24: 'var(--spacing-24)',
  32: 'var(--spacing-32)',
  40: 'var(--spacing-40)',
  48: 'var(--spacing-48)',
  56: 'var(--spacing-56)',
  64: 'var(--spacing-64)',
} as const;

// ============================================
// BORDER RADIUS TOKENS
// ============================================

export const radiusTokens = {
  none: 'var(--radius-none)',
  xs: 'var(--radius-xs)',
  sm: 'var(--radius-sm)',
  base: 'var(--radius-base)',
  md: 'var(--radius-md)',
  lg: 'var(--radius-lg)',
  xl: 'var(--radius-xl)',
  '2xl': 'var(--radius-2xl)',
  '3xl': 'var(--radius-3xl)',
  full: 'var(--radius-full)',
} as const;

// ============================================
// SHADOW TOKENS
// ============================================

export const shadowTokens = {
  xs: 'var(--shadow-xs)',
  sm: 'var(--shadow-sm)',
  base: 'var(--shadow-base)',
  md: 'var(--shadow-md)',
  lg: 'var(--shadow-lg)',
  xl: 'var(--shadow-xl)',
  '2xl': 'var(--shadow-2xl)',
  inner: 'var(--shadow-inner)',
} as const;

// ============================================
// ANIMATION TOKENS
// ============================================

export const animationTokens = {
  // Durations
  'duration-75': 'var(--animation-duration-75)',
  'duration-100': 'var(--animation-duration-100)',
  'duration-150': 'var(--animation-duration-150)',
  'duration-200': 'var(--animation-duration-200)',
  'duration-300': 'var(--animation-duration-300)',
  'duration-500': 'var(--animation-duration-500)',
  'duration-700': 'var(--animation-duration-700)',
  'duration-1000': 'var(--animation-duration-1000)',
  
  // Easing functions
  'ease-linear': 'var(--animation-ease-linear)',
  'ease-in': 'var(--animation-ease-in)',
  'ease-out': 'var(--animation-ease-out)',
  'ease-in-out': 'var(--animation-ease-in-out)',
} as const;

// ============================================
// USAGE EXAMPLES
// ============================================

/**
 * HOW TO USE THESE TOKENS
 * 
 * In React components:
 * ```tsx
 * const StyledButton = styled.button`
 *   padding: ${spacingTokens[2]} ${spacingTokens[4]};
 *   font-size: ${fontTokens.base};
 *   font-weight: ${fontTokens.medium};
 *   line-height: ${fontTokens.normal};
 *   border-radius: ${radiusTokens.md};
 *   background-color: ${colorTokens.primary};
 *   color: ${colorTokens['primary-foreground']};
 *   box-shadow: ${shadowTokens.sm};
 *   transition: all ${animationTokens['duration-150']} ${animationTokens['ease-out']};
 * `;
 * ```
 * 
 * In CSS/Styled Components:
 * ```css
 * .card {
 *   background: var(--card);
 *   color: var(--card-foreground);
 *   padding: var(--spacing-6);
 *   border-radius: var(--radius-lg);
 *   border: 1px solid var(--border);
 *   box-shadow: var(--shadow-sm);
 * }
 * ```
 * 
 * With Tailwind:
 * ```tsx
 * <div className="p-6 rounded-lg border shadow-sm bg-card text-card-foreground">
 *   Content here
 * </div>
 * ```
 */

// ============================================
// ACCESSIBILITY NOTES
// ============================================

/**
 * ACCESSIBILITY COMPLIANCE
 * 
 * - All text meets WCAG AA contrast ratios (4.5:1 minimum)
 * - Interactive elements have proper focus states
 * - Reduced motion support via prefers-reduced-motion
 * - High contrast mode support via prefers-contrast: high
 * - Semantic color tokens ensure consistent meaning
 * 
 * CONTRAST RATIOS:
 * - Normal text: 4.5:1 or higher (AA compliance)
 * - Large text: 3:1 or higher (AA compliance)
 * - Interactive elements: 3:1 or higher
 * - Focus indicators: 3:1 or higher against background
 */

export const accessibilityNotes = {
  contrast: {
    normalText: '4.5:1 minimum',
    largeText: '3:1 minimum',
    interactive: '3:1 minimum',
    focus: '3:1 minimum',
  },
  support: {
    reducedMotion: 'Automatic duration scaling',
    highContrast: 'Enhanced border and text contrast',
    screenReader: 'Semantic color tokens for meaning',
  },
} as const;