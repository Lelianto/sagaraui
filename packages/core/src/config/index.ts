/**
 * Configuration system for SagaraUI
 * 
 * Exports config loader and related utilities
 */

export { loadConfig, getDefaultConfig, type ConfigLoadResult } from './loader'
export type { SagaraUIConfig, SagaraUITheme, ConfigLoaderOptions } from './types'

import type { SagaraUIConfig } from './types'

/**
 * Helper function to define configuration
 * Provides TypeScript autocomplete for config files
 */
export function defineConfig(config: SagaraUIConfig): SagaraUIConfig {
  return config
}
