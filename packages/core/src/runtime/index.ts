/**
 * CSS-in-JS Runtime for SagaraUI
 * 
 * Provides runtime CSS generation for dynamic styling needs
 * Useful for server-side rendering and dynamic theming
 */

import { generateJITCSS, type JITOptions } from '../jit'

export interface RuntimeOptions extends JITOptions {
  inject?: boolean
  id?: string
  nonce?: string
}

export interface RuntimeInstance {
  className: string
  css: string
  styleElement: HTMLStyleElement | null
  remove: () => void
  update: (utilities: string[]) => RuntimeInstance
}

/**
 * Create a runtime style instance
 */
export function createRuntimeStyle(
  utilities: string[],
  options: RuntimeOptions = {}
): RuntimeInstance {
  const { inject = true, id = 'sagara-runtime', nonce } = options
  
  // Generate CSS
  const result = generateJITCSS(utilities, options)
  
  // Generate unique class name hash
  const className = `sg-${hashString(utilities.join('|'))}`
  
  let styleElement: HTMLStyleElement | null = null
  
  if (inject && typeof document !== 'undefined') {
    // Remove existing style element with same id
    const existing = document.getElementById(id)
    if (existing) {
      existing.remove()
    }
    
    // Create and inject style element
    styleElement = document.createElement('style')
    styleElement.id = id
    if (nonce) {
      styleElement.nonce = nonce
    }
    styleElement.textContent = result.css
    document.head.appendChild(styleElement)
  }
  
  return {
    className,
    css: result.css,
    styleElement,
    remove: () => {
      if (styleElement && styleElement.parentNode) {
        styleElement.parentNode.removeChild(styleElement)
        styleElement = null
      }
    },
    update: (newUtilities: string[]) => {
      const newResult = generateJITCSS(newUtilities, options)
      if (styleElement) {
        styleElement.textContent = newResult.css
      }
      return createRuntimeStyle(newUtilities, options)
    }
  }
}

/**
 * Generate CSS for runtime use without injection
 */
export function generateRuntimeCSS(
  utilities: string[],
  options: JITOptions = {}
): string {
  return generateJITCSS(utilities, options).css
}

/**
 * Runtime style hook for React
 */
export function useSagaraStyle(
  utilities: string[],
  options: RuntimeOptions = {}
): { className: string; css: string } {
  const className = `sg-${hashString(utilities.join('|'))}`
  const css = generateRuntimeCSS(utilities, options)
  
  return { className, css }
}

/**
 * Simple string hash function
 */
function hashString(str: string): string {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash // Convert to 32bit integer
  }
  return Math.abs(hash).toString(36)
}

/**
 * Runtime cache for performance
 */
class RuntimeCache {
  private cache = new Map<string, string>()
  private maxSize = 100
  
  get(key: string): string | undefined {
    return this.cache.get(key)
  }
  
  set(key: string, value: string): void {
    if (this.cache.size >= this.maxSize) {
      const firstKey = this.cache.keys().next().value
      if (firstKey) {
        this.cache.delete(firstKey)
      }
    }
    this.cache.set(key, value)
  }
  
  clear(): void {
    this.cache.clear()
  }
  
  size(): number {
    return this.cache.size
  }
}

export const runtimeCache = new RuntimeCache()

/**
 * Cached runtime CSS generation
 */
export function generateCachedRuntimeCSS(
  utilities: string[],
  options: JITOptions = {}
): string {
  const cacheKey = `${utilities.sort().join('|')}-${JSON.stringify(options)}`
   || {}
  const cached = runtimeCache.get(cacheKey)
  if (cached) {
    return cached
  }
  
  const css = generateRuntimeCSS(utilities, options)
  runtimeCache.set(cacheKey, css)
  
  return css
}
