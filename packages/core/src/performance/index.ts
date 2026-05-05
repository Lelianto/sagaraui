/**
 * Performance Optimizations for SagaraUI
 * 
 * Includes caching, memoization, and optimization utilities
 */

/**
 * Simple LRU Cache implementation
 */
export class LRUCache<K, V> {
  private cache = new Map<K, V>()
  private maxSize: number

  constructor(maxSize = 100) {
    this.maxSize = maxSize
  }

  get(key: K): V | undefined {
    if (!this.cache.has(key)) return undefined
    // Move to end (most recently used)
    const value = this.cache.get(key)!
    this.cache.delete(key)
    this.cache.set(key, value)
    return value
  }

  set(key: K, value: V): void {
    if (this.cache.has(key)) {
      this.cache.delete(key)
    } else if (this.cache.size >= this.maxSize) {
      // Remove least recently used (first item)
      const firstKey = this.cache.keys().next().value
      this.cache.delete(firstKey)
    }
    this.cache.set(key, value)
  }

  has(key: K): boolean {
    return this.cache.has(key)
  }

  clear(): void {
    this.cache.clear()
  }

  size(): number {
    return this.cache.size
  }
}

/**
 * Memoization decorator for functions
 */
export function memoize<Fn extends (...args: any[]) => any>(
  fn: Fn,
  keyGenerator?: (...args: Parameters<Fn>) => string
): Fn {
  const cache = new Map<string, ReturnType<Fn>>()

  return ((...args: Parameters<Fn>) => {
    const key = keyGenerator ? keyGenerator(...args) : JSON.stringify(args)
    
    if (cache.has(key)) {
      return cache.get(key)!
    }

    const result = fn(...args)
    cache.set(key, result)
    return result
  }) as Fn
}

/**
 * Debounce function
 */
export function debounce<T extends (...args: any[]) => any>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout> | null = null

  return (...args: Parameters<T>) => {
    if (timeoutId) {
      clearTimeout(timeoutId)
    }
    timeoutId = setTimeout(() => fn(...args), delay)
  }
}

/**
 * Throttle function
 */
export function throttle<T extends (...args: any[]) => any>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let lastCall = 0

  return (...args: Parameters<T>) => {
    const now = Date.now()
    if (now - lastCall >= delay) {
      lastCall = now
      fn(...args)
    }
  }
}

/**
 * Batch operations for improved performance
 */
export class BatchProcessor<T> {
  private queue: T[] = []
  private batchSize: number
  private processor: (batch: T[]) => void
  private timeoutId: ReturnType<typeof setTimeout> | null = null
  private delay: number

  constructor(
    batchSize: number,
    processor: (batch: T[]) => void,
    delay = 0
  ) {
    this.batchSize = batchSize
    this.processor = processor
    this.delay = delay
  }

  add(item: T): void {
    this.queue.push(item)

    if (this.queue.length >= this.batchSize) {
      this.flush()
    } else if (this.delay > 0) {
      this.scheduleFlush()
    }
  }

  private scheduleFlush(): void {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId)
    }
    this.timeoutId = setTimeout(() => this.flush(), this.delay)
  }

  flush(): void {
    if (this.queue.length === 0) return

    const batch = this.queue.splice(0)
    this.processor(batch)

    if (this.timeoutId) {
      clearTimeout(this.timeoutId)
      this.timeoutId = null
    }
  }
}

/**
 * String utilities for performance
 */
export class StringUtils {
  static hash(str: string): number {
    let hash = 0
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i)
      hash = ((hash << 5) - hash) + char
      hash = hash & hash
    }
    return hash
  }

  static hashCode(str: string): string {
    return Math.abs(this.hash(str)).toString(36)
  }

  static splitOnce(str: string, separator: string): [string, string] {
    const index = str.indexOf(separator)
    if (index === -1) return [str, '']
    return [str.slice(0, index), str.slice(index + 1)]
  }
}

/**
 * CSS minification utilities
 */
export class CSSMinifier {
  static minify(css: string): string {
    return css
      .replace(/\/\*[\s\S]*?\*\//g, '') // Remove comments
      .replace(/\s+/g, ' ') // Collapse whitespace
      .replace(/\s*([{}:;,])\s*/g, '$1') // Remove spaces around special chars
      .replace(/;\}/g, '}') // Remove last semicolon
      .trim()
  }

  static prettify(css: string): string {
    return css
      .replace(/([{}])/g, '\n$1\n')
      .replace(/;/g, ';\n')
      .replace(/^\s+/gm, '')
      .replace(/\n\s*\n/g, '\n')
      .trim()
  }
}

/**
 * Performance monitoring
 */
export class PerformanceMonitor {
  private metrics = new Map<string, number[]>()

  start(label: string): () => void {
    const startTime = performance.now()
    return () => {
      const duration = performance.now() - startTime
      this.record(label, duration)
    }
  }

  record(label: string, duration: number): void {
    if (!this.metrics.has(label)) {
      this.metrics.set(label, [])
    }
    this.metrics.get(label)!.push(duration)
  }

  getStats(label: string) {
    const durations = this.metrics.get(label)
    if (!durations || durations.length === 0) {
      return null
    }

    const sum = durations.reduce((a, b) => a + b, 0)
    const avg = sum / durations.length
    const min = Math.min(...durations)
    const max = Math.max(...durations)

    return {
      count: durations.length,
      sum,
      avg,
      min,
      max,
    }
  }

  getAllStats() {
    const stats: Record<string, any> = {}
    for (const [label] of this.metrics) {
      stats[label] = this.getStats(label)
    }
    return stats
  }

  clear(): void {
    this.metrics.clear()
  }
}

/**
 * Global performance monitor instance
 */
export const perfMonitor = new PerformanceMonitor()
