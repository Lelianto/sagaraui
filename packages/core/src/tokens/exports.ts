/**
 * Machine-readable token exports for AI integration
 * 
 * Provides structured data for AI systems to understand and work with SagaraUI
 */

import { SagaraUITheme } from '../config'
import { defaultRecipes } from '../recipes'
import { utilities } from '../utilities'

export interface TokenExports {
  version: string
  framework: 'sagaraui'
  tokens: {
    spacing: Record<string, string>
    colors: Record<string, string>
    radius: Record<string, string>
    breakpoints: Record<string, string>
  }
  utilities: {
    [category: string]: {
      [utilityName: string]: {
        properties: Record<string, string>
        description?: string
      }
    }
  }
  recipes: {
    [recipeName: string]: {
      utilities: string[]
      description?: string
      category?: string
    }
  }
  variants: {
    responsive: string[]
    interactive: string[]
    state: string[]
    position: string[]
  }
}

/**
 * Generate machine-readable token exports
 */
export function generateTokenExports(theme: SagaraUITheme = {}): TokenExports {
  const tokens = {
    spacing: theme.spacing || {
      '1': '4px',
      '2': '8px',
      '3': '12px',
      '4': '16px',
      '5': '20px',
      '6': '24px',
      '8': '32px',
      '10': '40px',
      '12': '48px',
      '16': '64px',
      '20': '80px',
      '24': '96px',
    },
    colors: theme.colors || {
      primary: '#2563eb',
      secondary: '#7c3aed',
      background: '#ffffff',
      foreground: '#0f172a',
      muted: '#f8fafc',
      accent: '#f1f5f9',
    },
    radius: theme.radius || {
      DEFAULT: '8px',
      sm: '4px',
      md: '8px',
      lg: '16px',
      xl: '24px',
      '2xl': '32px',
      full: '9999px',
    },
    breakpoints: theme.breakpoints || {
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    },
  }

  // Categorize utilities
  const categorizedUtilities: TokenExports['utilities'] = {}
  
  for (const [utilityName, utilityDefinition] of Object.entries(utilities)) {
    if (!utilityDefinition) continue // Skip if no definition
    
    let category = 'other'
    
    if (utilityName.startsWith('sg-')) {
      const baseName = utilityName.replace('sg-', '')
      
      if (['flex', 'block', 'hidden'].includes(baseName)) {
        category = 'display'
      } else if (['items-center', 'justify-center', 'justify-between'].includes(baseName)) {
        category = 'flex'
      } else if (baseName.startsWith('p-') || baseName.startsWith('m-')) {
        category = 'spacing'
      } else if (baseName.startsWith('gap-')) {
        category = 'gap'
      } else if (baseName.startsWith('rounded')) {
        category = 'radius'
      } else if (baseName.startsWith('w-') || baseName.startsWith('h-')) {
        category = 'sizing'
      } else if (baseName.startsWith('bg-')) {
        category = 'background'
      } else if (baseName.startsWith('text-')) {
        category = 'text'
      } else if (baseName.startsWith('border-')) {
        category = 'border'
      }
    }
    
    if (!categorizedUtilities[category]) {
      categorizedUtilities[category] = {}
    }
    
    const categoryUtilities = categorizedUtilities[category]!
    categoryUtilities[utilityName] = {
      properties: utilityDefinition!,
    }
  }

  // Categorize recipes
  const categorizedRecipes: TokenExports['recipes'] = {}
  
  for (const [recipeName, recipe] of Object.entries(defaultRecipes)) {
    categorizedRecipes[recipeName] = {
      utilities: recipe.utilities,
      ...(recipe.description && { description: recipe.description }),
      ...(recipe.category && { category: recipe.category }),
    }
  }

  return {
    version: '0.0.1',
    framework: 'sagaraui',
    tokens,
    utilities: categorizedUtilities,
    recipes: categorizedRecipes,
    variants: {
      responsive: ['sm:', 'md:', 'lg:', 'xl:', '2xl:'],
      interactive: ['hover:', 'focus:', 'active:', 'disabled:', 'group-hover:'],
      state: ['dark:', 'peer-checked:', 'motion-safe:'],
      position: ['first:', 'last:', 'odd:', 'even:'],
    },
  }
}

/**
 * Export tokens as JSON string
 */
export function exportTokensAsJSON(theme?: SagaraUITheme): string {
  return JSON.stringify(generateTokenExports(theme), null, 2)
}

/**
 * Get available utility categories
 */
export function getUtilityCategories(): string[] {
  return ['display', 'flex', 'spacing', 'gap', 'radius', 'sizing', 'background', 'text', 'border', 'other']
}

/**
 * Get available recipe categories
 */
export function getRecipeCategories(): string[] {
  return ['layout', 'interactive', 'other']
}
