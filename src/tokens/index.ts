/**
 * DESIGN TOKENS EXPORTS
 * ========================================
 * 
 * Centralized exports for all design system tokens
 * to be used throughout the application.
 */

export * from './tokens';

// Re-export commonly used token groups for convenience
export {
  fontTokens as typography,
  colorTokens as colors,
  spacingTokens as spacing,
  radiusTokens as radius,
  shadowTokens as shadows,
  animationTokens as animations,
} from './tokens';

// Type definitions for design tokens
export type FontTokens = typeof import('./tokens').fontTokens;
export type ColorTokens = typeof import('./tokens').colorTokens;
export type SpacingTokens = typeof import('./tokens').spacingTokens;
export type RadiusTokens = typeof import('./tokens').radiusTokens;
export type ShadowTokens = typeof import('./tokens').shadowTokens;
export type AnimationTokens = typeof import('./tokens').animationTokens;