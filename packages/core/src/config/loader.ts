/**
 * Configuration loader for SagaraUI
 * 
 * Automatically detects and loads sagara.config.ts files
 */

import { readFileSync, existsSync } from 'fs'
import { join } from 'path'
import { SagaraUIConfig, ConfigLoaderOptions } from './types'

const DEFAULT_CONFIG_FILE = 'sagara.config.ts'
const CONFIG_FILES = [
  'sagara.config.ts',
  'sagara.config.js',
  'sagara.config.mjs',
  'sagara.config.json',
]

export interface ConfigLoadResult {
  config: SagaraUIConfig
  configFile?: string
  loaded: boolean
}

/**
 * Load SagaraUI configuration from file
 */
export async function loadConfig(options: ConfigLoaderOptions = {}): Promise<ConfigLoadResult> {
  const {
    configFile = DEFAULT_CONFIG_FILE,
    rootDir = process.cwd(),
  } = options
  
  // Try to find config file
  const configPath = findConfigFile(rootDir, configFile)
  
  if (!configPath) {
    // Return default config if no file found
    return {
      config: getDefaultConfig(),
      loaded: false,
    }
  }
  
  try {
    // Load the config file
    const config = await loadConfigFile(configPath)
    
    return {
      config: mergeWithDefaults(config),
      configFile: configPath,
      loaded: true,
    }
  } catch (error) {
    console.warn(`Warning: Failed to load config file ${configPath}:`, error)
    
    return {
      config: getDefaultConfig(),
      configFile: configPath,
      loaded: false,
    }
  }
}

/**
 * Find config file in the specified directory
 */
function findConfigFile(rootDir: string, preferredFile?: string): string | null {
  const searchFiles = preferredFile ? [preferredFile, ...CONFIG_FILES] : CONFIG_FILES
  
  for (const file of searchFiles) {
    const configPath = join(rootDir, file)
    if (existsSync(configPath)) {
      return configPath
    }
  }
  
  return null
}

/**
 * Load config file based on its extension
 */
async function loadConfigFile(configPath: string): Promise<SagaraUIConfig> {
  const ext = configPath.split('.').pop()
  
  switch (ext) {
    case 'ts':
    case 'js':
    case 'mjs':
      return loadModuleConfig(configPath)
    
    case 'json':
      return loadJSONConfig(configPath)
    
    default:
      throw new Error(`Unsupported config file format: ${ext}`)
  }
}

/**
 * Load TypeScript/JavaScript config file
 */
async function loadModuleConfig(configPath: string): Promise<SagaraUIConfig> {
  try {
    // Clear require cache to ensure fresh load
    delete require.cache[require.resolve(configPath)]
    
    const configModule = require(configPath)
    const config = configModule.default || configModule
    
    return validateConfig(config)
  } catch (error) {
    throw new Error(`Failed to load module config: ${error}`)
  }
}

/**
 * Load JSON config file
 */
function loadJSONConfig(configPath: string): SagaraUIConfig {
  try {
    const configContent = readFileSync(configPath, 'utf-8')
    const config = JSON.parse(configContent)
    
    return validateConfig(config)
  } catch (error) {
    throw new Error(`Failed to load JSON config: ${error}`)
  }
}

/**
 * Validate configuration structure
 */
function validateConfig(config: any): SagaraUIConfig {
  if (!config || typeof config !== 'object') {
    throw new Error('Config must be an object')
  }
  
  return config as SagaraUIConfig
}

/**
 * Get default configuration
 */
export function getDefaultConfig(): SagaraUIConfig {
  return {
    theme: {
      colors: {
        primary: '#2563eb',
        secondary: '#7c3aed',
        background: '#ffffff',
        foreground: '#0f172a',
        muted: '#f8fafc',
        accent: '#f1f5f9',
      },
      spacing: {
        1: '4px',
        2: '8px',
        3: '12px',
        4: '16px',
        5: '20px',
        6: '24px',
        8: '32px',
        10: '40px',
        12: '48px',
        16: '64px',
        20: '80px',
        24: '96px',
      },
      radius: {
        DEFAULT: '8px',
        sm: '4px',
        md: '8px',
        lg: '16px',
        xl: '24px',
        '2xl': '32px',
        full: '9999px',
      },
      breakpoints: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1536px',
      },
    },
    content: [
      './app/**/*.{js,ts,jsx,tsx}',
      './pages/**/*.{js,ts,jsx,tsx}',
      './components/**/*.{js,ts,jsx,tsx}',
      './src/**/*.{js,ts,jsx,tsx}',
    ],
  }
}

/**
 * Merge user config with defaults
 */
function mergeWithDefaults(userConfig: SagaraUIConfig): SagaraUIConfig {
  const defaultConfig = getDefaultConfig()
  
  return {
    theme: {
      ...defaultConfig.theme,
      ...userConfig.theme,
      colors: {
        ...defaultConfig.theme?.colors,
        ...userConfig.theme?.colors,
      },
      spacing: {
        ...defaultConfig.theme?.spacing,
        ...userConfig.theme?.spacing,
      },
      radius: {
        ...defaultConfig.theme?.radius,
        ...userConfig.theme?.radius,
      },
      breakpoints: {
        ...defaultConfig.theme?.breakpoints,
        ...userConfig.theme?.breakpoints,
      },
    },
    content: userConfig.content ?? defaultConfig.content,
    presets: userConfig.presets ?? defaultConfig.presets,
    plugins: userConfig.plugins ?? defaultConfig.plugins ?? [],
  }
}
