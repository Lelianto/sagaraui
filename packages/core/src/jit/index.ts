/**
 * JIT (Just-In-Time) Engine for SagaraUI
 * 
 * Generates utilities on-demand based on actual usage
 * This is the core of the AI-native styling approach
 */

import { getUtility } from '../utilities'
import { parseVariant, generateVariantCSS, type ResponsiveBreakpoints } from '../variants'
import { generateCSS } from '../generator'

export interface JITOptions {
  theme?: {
    colors?: Record<string, string> | undefined
    spacing?: Record<string, string> | undefined
    breakpoints?: ResponsiveBreakpoints | undefined
  } | undefined
  safelist?: string[] | undefined
  presets?: string[] | undefined
}

export interface JITResult {
  utilities: string[]
  css: string
  stats: {
    total: number
    base: number
    variants: number
    arbitrary: number
  }
}

import { isArbitraryValue } from '../arbitrary'

/**
 * Main JIT function - generate CSS only for used utilities
 */
export function generateJITCSS(
  usedUtilities: string[],
  options: JITOptions = {}
): JITResult {
  const { safelist = [] } = options
  
  // Combine used utilities with safelist, and filter only SagaraUI utilities
  const allUtilities = Array.from(new Set([...usedUtilities, ...safelist]))
    .filter(u => {
      const baseUtilityName = parseVariant(u).baseUtility
      return baseUtilityName.startsWith('sg-') || baseUtilityName.startsWith('recipe-')
    })
  
  const stats = {
    total: allUtilities.length,
    base: 0,
    variants: 0,
    arbitrary: 0,
  }
  
  for (const utility of allUtilities) {
    if (isArbitraryValue(utility)) {
      stats.arbitrary++
    } else if (utility.includes(':')) {
      stats.variants++
    } else {
      stats.base++
    }
  }
  
  const css = generateCSS(allUtilities, {
    breakpoints: options.theme?.breakpoints
  })
  
  return {
    utilities: allUtilities,
    css,
    stats,
  }
}

/**
 * JIT engine class for managing state
 */
export class JITEngine {
  private cache: Map<string, JITResult> = new Map()
  private options: JITOptions
  
  constructor(options: JITOptions = {}) {
    this.options = options
  }
  
  /**
   * Generate CSS with caching
   */
  generate(usedUtilities: string[]): JITResult {
    const cacheKey = usedUtilities.sort().join('|')
    
    if (this.cache.has(cacheKey)) {
      return this.cache.get(cacheKey)!
    }
    
    const result = generateJITCSS(usedUtilities, this.options)
    this.cache.set(cacheKey, result)
    
    return result
  }
  
  /**
   * Clear cache
   */
  clearCache(): void {
    this.cache.clear()
  }
  
  /**
   * Update options
   */
  updateOptions(options: Partial<JITOptions>): void {
    this.options = { ...this.options, ...options }
    this.clearCache()
  }
  
  /**
   * Get cache stats
   */
  getCacheStats() {
    return {
      size: this.cache.size,
      keys: Array.from(this.cache.keys()),
    }
  }
}

/**
 * Create a JIT engine instance
 */
export function createJITEngine(options: JITOptions = {}): JITEngine {
  return new JITEngine(options)
}
