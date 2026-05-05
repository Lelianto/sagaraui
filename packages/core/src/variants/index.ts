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
  order: VariantOrder[]
}

export type VariantOrder = 'responsive' | 'interactive' | 'state' | 'position'

/**
 * Parse a utility name to extract variant information
 */
export function parseVariant(utilityName: string): ParsedVariant {
  const parts = utilityName.split(':')
  if (parts.length === 1) {
    return { variants: [], baseUtility: parts[0] || '', order: [] }
  }
  
  const baseUtility = parts.pop()!
  const variants = parts
  
  // Determine variant order for proper CSS nesting
  const order: VariantOrder[] = []
  for (const variant of variants) {
    if (['sm', 'md', 'lg', 'xl', '2xl'].includes(variant)) {
      order.push('responsive')
    } else if (['hover', 'focus', 'active', 'disabled', 'group-hover'].includes(variant)) {
      order.push('interactive')
    } else if (['dark', 'peer-checked', 'motion-safe'].includes(variant)) {
      order.push('state')
    } else if (['first', 'last', 'odd', 'even'].includes(variant)) {
      order.push('position')
    }
  }
  
  return { variants, baseUtility, order }
}

/**
 * Generate CSS for a variant utility with proper ordering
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
  let pseudoClasses: string[] = []
  let combinators: string[] = []
  
  // Process variants in order for proper CSS nesting
  for (const variant of parsed.variants) {
    if (['sm', 'md', 'lg', 'xl', '2xl'].includes(variant)) {
      const bp = config.breakpoints?.[variant] || defaultBreakpoints[variant]
      if (bp) mediaQueries.push(`@media (min-width: ${bp})`)
    } else if (variant === 'hover') {
      pseudoClasses.push(':hover')
    } else if (variant === 'focus') {
      pseudoClasses.push(':focus')
    } else if (variant === 'active') {
      pseudoClasses.push(':active')
    } else if (variant === 'disabled') {
      pseudoClasses.push(':disabled')
    } else if (variant === 'dark') {
      combinators.push('.dark ')
    } else if (variant === 'first') {
      pseudoClasses.push(':first-child')
    } else if (variant === 'last') {
      pseudoClasses.push(':last-child')
    } else if (variant === 'odd') {
      pseudoClasses.push(':nth-child(odd)')
    } else if (variant === 'even') {
      pseudoClasses.push(':nth-child(even)')
    } else if (variant === 'group-hover') {
      combinators.push('.group:hover ')
    } else if (variant === 'peer-checked') {
      combinators.push('.peer:checked ~ ')
    } else if (variant === 'motion-safe') {
      mediaQueries.push(`@media (prefers-reduced-motion: no-preference)`)
    }
  }
  
  // Apply combinators first (parent selectors)
  for (const combinator of combinators) {
    selector = `${combinator}${selector}`
  }
  
  // Apply pseudo-classes
  for (const pseudo of pseudoClasses) {
    selector = `${selector}${pseudo}`
  }
  
  let css = `${selector} {\n  ${utilityCSS}\n}`
  
  // Wrap in media queries if any exist (outermost)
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
