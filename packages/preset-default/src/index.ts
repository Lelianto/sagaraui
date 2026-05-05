/**
 * SagaraUI Default Preset - Design tokens and theme configuration
 * 
 * This package contains the default design tokens for SagaraUI.
 * Day 2 implementation with spacing and radius tokens.
 */

export const theme = {
  spacing: {
    1: "4px",
    2: "8px",
    3: "12px",
    4: "16px",
    5: "20px",
    6: "24px",
    8: "32px",
  },
  radius: {
    DEFAULT: "8px",
    lg: "16px",
  },
} as const

export type Theme = typeof theme

// Helper types for utility generation
export type SpacingScale = keyof typeof theme.spacing
export type RadiusScale = keyof typeof theme.radius
