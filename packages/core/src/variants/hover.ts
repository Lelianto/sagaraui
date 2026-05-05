/**
 * Hover variants for SagaraUI
 * 
 * Supports: hover:
 */

/**
 * Generate hover CSS for a utility
 */
export function generateHoverCSS(utilityName: string, utilityCSS: string): string {
  const escapedUtilityName = utilityName.replace(/\./g, '\\.').replace(/\[/g, '\\[').replace(/\]/g, '\\]')
  const className = `.hover\\:${escapedUtilityName}:hover`
  
  return `${className} {
  ${utilityCSS}
}`
}

/**
 * Check if a utility name contains a hover variant
 */
export function hasHoverVariant(utilityName: string): utilityName is `hover:${string}` {
  return utilityName.startsWith('hover:')
}

/**
 * Extract base utility name from hover variant
 */
export function parseHoverUtility(utilityName: `hover:${string}`): {
  baseUtility: string
} {
  const baseUtility = utilityName.replace('hover:', '')
  return { baseUtility }
}
