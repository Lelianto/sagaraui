/**
 * Configuration types for SagaraUI
 */

export interface SagaraUIConfig {
  theme?: SagaraUITheme
  content?: string[] | undefined
  presets?: string[] | undefined
  plugins?: any[] | undefined
}

export interface SagaraUITheme {
  colors?: Record<string, string>
  spacing?: Record<string, string>
  radius?: Record<string, string>
  breakpoints?: Record<string, string>
}

export interface ConfigLoaderOptions {
  configFile?: string
  rootDir?: string
}
