/**
 * Dark mode variants for SagaraUI
 * 
 * Supports: dark:
 */

/**
 * Generate dark mode CSS for a utility
 */
export function generateDarkCSS(utilityName: string, utilityCSS: string): string {
  const escapedUtilityName = utilityName.replace(/\./g, '\\.').replace(/\[/g, '\\[').replace(/\]/g, '\\]')
  const className = `.dark .dark\\:${escapedUtilityName}`
  
  return `${className} {
  ${utilityCSS}
}`
}

/**
 * Check if a utility name contains a dark mode variant
 */
export function hasDarkVariant(utilityName: string): utilityName is `dark:${string}` {
  return utilityName.startsWith('dark:')
}

/**
 * Extract base utility name from dark mode variant
 */
export function parseDarkUtility(utilityName: `dark:${string}`): {
  baseUtility: string
} {
  const baseUtility = utilityName.replace('dark:', '')
  return { baseUtility }
}
