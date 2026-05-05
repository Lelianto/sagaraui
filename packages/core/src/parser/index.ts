/**
 * Class parser for SagaraUI
 * 
 * Validates utility classes, removes duplicates, and normalizes utility lists
 */

import { ParsedResult } from '../types'
import { hasUtility } from '../utilities'

export interface ParserOptions {
  allowUnknown?: boolean
  sortUtilities?: boolean
}

/**
 * Parse and validate utility classes with recipe support
 */
export function parseUtilities(
  utilities: string[],
  options: ParserOptions = {}
): ParsedResult {
  const { allowUnknown = false, sortUtilities = true } = options
  
  const validUtilities: string[] = []
  const invalidUtilities: string[] = []
  const seen = new Set<string>()
  const duplicates: string[] = []
  
  for (const utility of utilities) {
    // Check for duplicates
    if (seen.has(utility)) {
      duplicates.push(utility)
      continue
    }
    
    seen.add(utility)
    
    // Check if this is a recipe
    const isRecipe = utility.startsWith('recipe-')
    
    // Check if this is a variant utility
    const variantPrefixes = ['sm:', 'md:', 'lg:', 'hover:', 'dark:']
    const isVariant = variantPrefixes.some(prefix => utility.startsWith(prefix))
    
    let isValid = false
    
    if (isRecipe) {
      // For recipes, we'll validate them later in the build process
      isValid = true
    } else if (isVariant) {
      // For variant utilities, extract the base utility and validate it
      const baseUtility = utility.replace(/^(sm:|md:|lg:|hover:|dark:)/, '')
      if (hasUtility(baseUtility)) {
        isValid = true
      }
    } else {
      // For base utilities, validate directly
      if (hasUtility(utility)) {
        isValid = true
      }
    }
    
    if (isValid) {
      validUtilities.push(utility)
    } else if (!allowUnknown) {
      invalidUtilities.push(utility)
    } else {
      // If allowing unknown utilities, add them to valid list
      validUtilities.push(utility)
    }
  }
  
  // Sort utilities for consistent output
  const finalValid = sortUtilities 
    ? validUtilities.sort()
    : validUtilities
  
  return {
    validUtilities: finalValid,
    invalidUtilities,
    duplicates,
  }
}

/**
 * Get statistics about parsed utilities
 */
export function getParseStats(result: ParsedResult) {
  return {
    total: result.validUtilities.length + result.invalidUtilities.length + result.duplicates.length,
    valid: result.validUtilities.length,
    invalid: result.invalidUtilities.length,
    duplicates: result.duplicates.length,
  }
}
