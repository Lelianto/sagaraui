/**
 * Variants system for SagaraUI
 * 
 * Combines responsive, hover, dark mode, and advanced state variants
 * Supports composable variants like md:hover:dark:sg-p-4
 */

export interface ResponsiveBreakpoints {
  sm?: string
  md?: string
  lg?: string
  xl?: string
  '2xl'?: string
  [key: string]: string | undefined
}

export const defaultBreakpoints: ResponsiveBreakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
}

export interface VariantConfig {
  breakpoints?: ResponsiveBreakpoints
}

export interface ParsedVariant {
  variants: string[]
  baseUtility: string
}

/**
 * Parse a utility name to extract variant information
 */
export function parseVariant(utilityName: string): ParsedVariant {
  const parts = utilityName.split(':')
  if (parts.length === 1) {
    return { variants: [], baseUtility: parts[0] || '' }
  }
  
  const baseUtility = parts.pop()!
  return { variants: parts, baseUtility }
}

/**
 * Generate CSS for a variant utility
 */
export function generateVariantCSS(
  utilityName: string,
  utilityCSS: string,
  config: VariantConfig = {}
): string | null {
  const parsed = parseVariant(utilityName)
  
  if (parsed.variants.length === 0) {
    return null // No variant, return null for base utilities
  }
  
  const escapedUtilityName = utilityName.replace(/\./g, '\\.').replace(/\[/g, '\\[').replace(/\]/g, '\\]')
  let selector = `.${escapedUtilityName}`
  
  let mediaQueries: string[] = []
  
  for (const variant of parsed.variants) {
    if (['sm', 'md', 'lg', 'xl', '2xl'].includes(variant)) {
      const bp = config.breakpoints?.[variant] || defaultBreakpoints[variant]
      if (bp) mediaQueries.push(`@media (min-width: ${bp})`)
    } else if (variant === 'hover') {
      selector = `${selector}:hover`
    } else if (variant === 'focus') {
      selector = `${selector}:focus`
    } else if (variant === 'active') {
      selector = `${selector}:active`
    } else if (variant === 'disabled') {
      selector = `${selector}:disabled`
    } else if (variant === 'dark') {
      selector = `.dark ${selector}`
    } else if (variant === 'first') {
      selector = `${selector}:first-child`
    } else if (variant === 'last') {
      selector = `${selector}:last-child`
    } else if (variant === 'odd') {
      selector = `${selector}:nth-child(odd)`
    } else if (variant === 'even') {
      selector = `${selector}:nth-child(even)`
    } else if (variant === 'group-hover') {
      selector = `.group:hover ${selector}`
    } else if (variant === 'peer-checked') {
      selector = `.peer:checked ~ ${selector}`
    } else if (variant === 'motion-safe') {
      mediaQueries.push(`@media (prefers-reduced-motion: no-preference)`)
    }
  }
  
  let css = `${selector} {\n  ${utilityCSS}\n}`
  
  // Wrap in media queries if any exist
  for (let i = mediaQueries.length - 1; i >= 0; i--) {
    css = `${mediaQueries[i]} {\n  ${css}\n}`
  }
  
  return css
}

/**
 * Check if a utility name has any variant
 */
export function hasVariant(utilityName: string): boolean {
  return parseVariant(utilityName).variants.length > 0
}
