/**
 * Arbitrary value system for SagaraUI
 * 
 * Supports utilities with arbitrary values like: sg-p-[18px], sg-bg-[#0f172a]
 */

/**
 * Parse an arbitrary value from a base utility string
 */
export function parseArbitraryValue(utility: string): { base: string; value: string } | null {
  const arbitraryMatch = utility.match(/^sg-([a-z-]+)-\[([^\]]+)\]$/)
  if (!arbitraryMatch) return null
  
  const base = arbitraryMatch[1]
  const value = arbitraryMatch[2]
  
  if (!base || !value) return null
  
  return { base, value }
}

/**
 * Check if a utility is an arbitrary value
 */
export function isArbitraryValue(utility: string): boolean {
  return /\[.*\]/.test(utility)
}

/**
 * Map utility base prefixes to CSS properties
 */
export const arbitraryPropertyMap: Record<string, string | string[]> = {
  'p': 'padding',
  'pt': 'padding-top',
  'pr': 'padding-right',
  'pb': 'padding-bottom',
  'pl': 'padding-left',
  'px': ['padding-left', 'padding-right'],
  'py': ['padding-top', 'padding-bottom'],
  'm': 'margin',
  'mt': 'margin-top',
  'mr': 'margin-right',
  'mb': 'margin-bottom',
  'ml': 'margin-left',
  'mx': ['margin-left', 'margin-right'],
  'my': ['margin-top', 'margin-bottom'],
  'w': 'width',
  'h': 'height',
  'max-w': 'max-width',
  'min-w': 'min-width',
  'max-h': 'max-height',
  'min-h': 'min-height',
  'text': ['font-size', 'color'], // Simplification: text-[18px] vs text-[#fff]
  'bg': 'background-color',
  'rounded': 'border-radius',
  'gap': 'gap',
  'shadow': 'box-shadow',
  'opacity': 'opacity',
  'z': 'z-index',
  'border': 'border',
  'border-t': 'border-top',
  'border-r': 'border-right',
  'border-b': 'border-bottom',
  'border-l': 'border-left',
  'top': 'top',
  'right': 'right',
  'bottom': 'bottom',
  'left': 'left',
}

/**
 * Generate a utility definition object for an arbitrary value
 */
export function generateArbitraryDefinition(parsed: { base: string; value: string }): Record<string, string> | null {
  const { base, value } = parsed
  const property = arbitraryPropertyMap[base]
  
  if (!property) return null
  
  // Special logic for 'text-' because it can be size or color
  if (base === 'text') {
    if (value.startsWith('#') || value.startsWith('rgb') || value.startsWith('hsl') || value === 'transparent') {
      return { 'color': value }
    } else {
      return { 'font-size': value }
    }
  }

  const definition: Record<string, string> = {}
  
  if (Array.isArray(property)) {
    for (const prop of property) {
      definition[prop] = value
    }
  } else {
    definition[property] = value
  }
  
  return definition
}
