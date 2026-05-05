/**
 * Responsive variants for SagaraUI
 * 
 * Supports: sm:, md:, lg:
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
}

export type ResponsiveVariant = 'sm' | 'md' | 'lg' | 'xl' | '2xl'

/**
 * Generate responsive CSS for a utility
 */
export function generateResponsiveCSS(
  utilityName: string,
  utilityCSS: string,
  breakpoint: ResponsiveVariant,
  breakpoints: ResponsiveBreakpoints = defaultBreakpoints
): string {
  const mediaQuery = `@media (min-width: ${breakpoints[breakpoint]})`
  const escapedUtilityName = utilityName.replace(/\./g, '\\.').replace(/\[/g, '\\[').replace(/\]/g, '\\]')
  const className = `.${breakpoint}\\:${escapedUtilityName}`
  
  return `${mediaQuery} {
  ${className} {
    ${utilityCSS}
  }
}`
}

/**
 * Check if a utility name contains a responsive variant
 */
export function hasResponsiveVariant(utilityName: string): utilityName is `${ResponsiveVariant}:${string}` {
  const responsivePrefixes = ['sm:', 'md:', 'lg:']
  return responsivePrefixes.some(prefix => utilityName.startsWith(prefix))
}

/**
 * Extract responsive variant and base utility name
 */
export function parseResponsiveUtility(utilityName: `${ResponsiveVariant}:${string}`): {
  variant: ResponsiveVariant
  baseUtility: string
} {
  const [variant, ...baseParts] = utilityName.split(':')
  const baseUtility = baseParts.join(':')
  
  return {
    variant: variant as ResponsiveVariant,
    baseUtility,
  }
}
