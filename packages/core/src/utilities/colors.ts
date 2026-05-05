/**
 * Color utilities for SagaraUI
 * 
 * Supports: sg-bg-*, sg-text-*, sg-border-*
 */

import { UtilityDefinition } from '../types'

export interface ColorUtilities {
  [utilityName: string]: UtilityDefinition
}

/**
 * Generate color utilities from theme tokens
 */
export function generateColorUtilities(colors: Record<string, string>): ColorUtilities {
  const utilities: ColorUtilities = {}
  
  for (const [colorName, colorValue] of Object.entries(colors)) {
    // Background utilities: sg-bg-primary
    utilities[`sg-bg-${colorName}`] = {
      'background-color': colorValue,
    }
    
    // Text utilities: sg-text-primary
    utilities[`sg-text-${colorName}`] = {
      color: colorValue,
    }
    
    // Border utilities: sg-border-primary
    utilities[`sg-border-${colorName}`] = {
      'border-color': colorValue,
    }
  }
  
  return utilities
}

/**
 * Default color utilities using the default theme
 */
export const defaultColorUtilities: ColorUtilities = generateColorUtilities({
  primary: '#2563eb',
  secondary: '#7c3aed',
  background: '#ffffff',
  foreground: '#0f172a',
  muted: '#f8fafc',
  accent: '#f1f5f9',
})
