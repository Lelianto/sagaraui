/**
 * SagaraUI - The AI-ready styling framework.
 * 
 * Core package containing the utility engine for Day 2 implementation.
 */

export const version = '0.0.1'

// Export core engine components
export { scanUtilities } from './scanner'
export { parseUtilities, getParseStats } from './parser'
export { generateCSS, generateCSSWithHeader } from './generator'
export { writeCSSFile, getDefaultOutputPath } from './output'
export { generateJITCSS, createJITEngine, type JITOptions, type JITResult } from './jit'

// Export runtime and performance
export {
  createRuntimeStyle,
  generateRuntimeCSS,
  useSagaraStyle,
  generateCachedRuntimeCSS,
  runtimeCache,
  type RuntimeOptions,
  type RuntimeInstance
} from './runtime'
export {
  LRUCache,
  memoize,
  debounce,
  throttle,
  BatchProcessor,
  StringUtils,
  CSSMinifier,
  PerformanceMonitor,
  perfMonitor
} from './performance'

// Export variants
export type {
  ResponsiveBreakpoints,
  VariantConfig,
  ParsedVariant,
  VariantOrder
} from './variants'

// Export configuration system
export { loadConfig, getDefaultConfig, defineConfig } from './config'
export type { SagaraUIConfig, SagaraUITheme, ConfigLoadResult } from './config'

// Export utilities and registry
export { utilities, getUtilityNames, hasUtility, getUtility, generateUtilitiesFromTheme } from './utilities'

// Export types
export type { ScannerOptions } from './scanner'
export type { ParserOptions } from './parser'
export type { CSSGeneratorOptions } from './generator'
export type { OutputOptions } from './output'
export type { UtilityDefinition, UtilityRegistry, ScanResult, ParsedResult, GenerateOptions } from './types'

// Export tokens and semantic AI engine foundation
export { generateTokenExports, exportTokensAsJSON } from './tokens'
export { generateLLMContext, type PromptMapping } from './semantic'

/**
 * Main build function that orchestrates the entire process
 */
import { scanUtilities, type ScannerOptions } from './scanner'
import { parseUtilities, getParseStats, type ParserOptions } from './parser'
import { generateCSSWithHeader, type CSSGeneratorOptions } from './generator'
import { writeCSSFile, type OutputOptions } from './output'
import { loadConfig, type SagaraUIConfig } from './config'

export interface BuildOptions {
  scanner?: ScannerOptions
  parser?: ParserOptions
  generator?: CSSGeneratorOptions
  output?: OutputOptions
  config?: SagaraUIConfig
  jit?: boolean
  jitOptions?: import('./jit').JITOptions
}

import { processPlugins } from './plugins'
import { utilities as globalUtilities } from './utilities'
import { defaultRecipes as globalRecipes } from './recipes'

export async function build(options: BuildOptions = {}) {
  console.log('🚀 Starting SagaraUI build...')
  
  try {
    // Step 0: Load configuration
    console.log('⚙️ Loading configuration...')
    const configResult = await loadConfig()
    const config = options.config || configResult.config
    
    if (configResult.loaded) {
      console.log(`✓ Loaded config from ${configResult.configFile}`)
    } else {
      console.log('✓ Using default configuration')
    }
    
    // Process plugins
    if (config.plugins && config.plugins.length > 0) {
      console.log(`🔌 Processing ${config.plugins.length} plugins...`)
      const pluginResult = processPlugins(config.plugins, config.theme || {})
      
      // Inject plugin utilities and recipes into global registries
      Object.assign(globalUtilities, pluginResult.utilities)
      Object.assign(globalRecipes, pluginResult.recipes)
      
      console.log(`✓ Added ${Object.keys(pluginResult.utilities).length} custom utilities`)
      console.log(`✓ Added ${Object.keys(pluginResult.recipes).length} custom recipes`)
    }
    
    // Step 1: Scan for utilities
    console.log('📁 Scanning files...')
    const scanResult = scanUtilities(options.scanner)
    console.log(`✓ Scanned ${scanResult.files.length} files`)
    console.log(`✓ Found ${scanResult.utilities.length} utilities`)
    
    let css: string
    let stats: any
    
    // Step 2: Use JIT or traditional build
    if (options.jit) {
      console.log('⚡ Using JIT engine...')
      const { generateJITCSS } = await import('./jit')
      
      const jitOptions = {
        ...options.jitOptions,
        theme: {
          colors: config.theme?.colors,
          spacing: config.theme?.spacing,
          breakpoints: config.theme?.breakpoints,
        },
      }
      
      const jitResult = generateJITCSS(scanResult.utilities, jitOptions)
      css = jitResult.css
      stats = jitResult.stats
      
      console.log(`✓ Generated CSS for ${stats.total} utilities (JIT)`)
      console.log(`  - Base: ${stats.base}`)
      console.log(`  - Variants: ${stats.variants}`)
      console.log(`  - Arbitrary: ${stats.arbitrary}`)
    } else {
      // Traditional build
      console.log('🔍 Parsing utilities...')
      const parseResult = parseUtilities(scanResult.utilities, options.parser)
      stats = getParseStats(parseResult)
      
      console.log(`✓ Valid utilities: ${stats.valid}`)
      if (stats.invalid > 0) {
        console.log(`⚠ Invalid utilities: ${stats.invalid}`)
        console.log(`   ${parseResult.invalidUtilities.join(', ')}`)
      }
      if (stats.duplicates > 0) {
        console.log(`⚠ Duplicate utilities: ${stats.duplicates}`)
      }
      
      // Step 3: Generate CSS with theme support
      console.log('🎨 Generating CSS...')
      const generatorOptions = {
        ...options.generator,
        breakpoints: config.theme?.breakpoints || undefined,
      }
      css = generateCSSWithHeader(parseResult.validUtilities, generatorOptions)
      console.log(`✓ Generated CSS for ${stats.valid} utilities`)
    }
    
    // Step 4: Write to file
    console.log('💾 Writing CSS file...')
    writeCSSFile(css, options.output)
    
    console.log('🎉 Build completed successfully!')
    
    return {
      scanResult,
      css,
      stats,
      config,
    }
  } catch (error) {
    console.error('❌ Build failed:', error)
    throw error
  }
}

export function createSagaraUI() {
  return {
    version,
    message: 'SagaraUI - The AI-ready styling framework.',
    build,
  }
}
