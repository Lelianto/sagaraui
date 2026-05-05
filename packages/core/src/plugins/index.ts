/**
 * Plugin System for SagaraUI
 * 
 * Allows users to extend SagaraUI with custom utilities, recipes, and variants.
 */

import { UtilityRegistry } from '../types'
import { RecipeRegistry } from '../recipes'

export interface PluginAPI {
  addUtilities: (utilities: UtilityRegistry) => void
  addRecipes: (recipes: RecipeRegistry) => void
  theme: (path: string, defaultValue?: any) => any
  // e.g. e('.foo') -> '.foo' with escaping
  e: (className: string) => string
}

export type PluginFunction = (api: PluginAPI) => void

export interface PluginWithConfig {
  handler: PluginFunction
  config?: any
}

export type Plugin = PluginFunction | PluginWithConfig

/**
 * Creates a plugin object
 */
export function createPlugin(handler: PluginFunction, config?: any): PluginWithConfig {
  return { handler, config }
}

/**
 * Processes plugins and returns aggregated extensions
 */
export function processPlugins(plugins: Plugin[], themeObj: any): {
  utilities: UtilityRegistry
  recipes: RecipeRegistry
} {
  const customUtilities: UtilityRegistry = {}
  const customRecipes: RecipeRegistry = {}

  const api: PluginAPI = {
    addUtilities(utilities) {
      Object.assign(customUtilities, utilities)
    },
    addRecipes(recipes) {
      Object.assign(customRecipes, recipes)
    },
    theme(path: string, defaultValue?: any) {
      const keys = path.split('.')
      let result = themeObj
      for (const key of keys) {
        if (result == null) break
        result = result[key]
      }
      return result !== undefined ? result : defaultValue
    },
    e(className: string) {
      return className.replace(/\./g, '\\.').replace(/\[/g, '\\[').replace(/\]/g, '\\]')
    }
  }

  for (const plugin of plugins) {
    const handler = typeof plugin === 'function' ? plugin : plugin.handler
    if (typeof handler === 'function') {
      handler(api)
    }
  }

  return {
    utilities: customUtilities,
    recipes: customRecipes,
  }
}
