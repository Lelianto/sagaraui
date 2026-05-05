/**
 * Core types for SagaraUI utility engine
 */

export interface UtilityDefinition {
  [property: string]: string
}

export interface UtilityRegistry {
  [utilityName: string]: UtilityDefinition
}

export interface ScanResult {
  files: string[]
  utilities: string[]
}

export interface ParsedResult {
  validUtilities: string[]
  invalidUtilities: string[]
  duplicates: string[]
}

export interface GenerateOptions {
  theme?: any
  minify?: boolean
}
