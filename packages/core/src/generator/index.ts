/**
 * CSS generator for SagaraUI
 * 
 * Converts utility registry into CSS output with variant support
 */

import { GenerateOptions } from '../types'
import { getUtility } from '../utilities'
import { generateVariantCSS, parseVariant, type ResponsiveBreakpoints } from '../variants'
import { compileRecipes, defaultRecipes } from '../recipes'
import { isArbitraryValue, parseArbitraryValue, generateArbitraryDefinition } from '../arbitrary'

export interface CSSGeneratorOptions extends GenerateOptions {
  indent?: string
  newline?: string
  breakpoints?: ResponsiveBreakpoints | undefined
}

const DEFAULT_OPTIONS: CSSGeneratorOptions = {
  minify: false,
  indent: '  ',
  newline: '\n',
}

/**
 * Generate CSS for a single utility (base utilities only)
 */
function generateBaseUtilityCSS(
  utilityName: string,
  utilityDefinition: Record<string, string>,
  options: CSSGeneratorOptions
): string {
  const { minify, indent, newline } = options
  
  const escapedUtilityName = utilityName.replace(/\[/g, '\\[').replace(/\]/g, '\\]')
  
  if (minify) {
    const properties = Object.entries(utilityDefinition)
      .map(([prop, value]) => `${prop}:${value}`)
      .join(';')
    return `.${escapedUtilityName}{${properties}}`
  }
  
  const properties = Object.entries(utilityDefinition)
    .map(([prop, value]) => `${indent}${prop}: ${value};`)
    .join(newline)
  
  return [
    `.${escapedUtilityName} {`,
    properties,
    `}`,
  ].join(newline)
}

/**
 * Generate CSS for a single utility including variants
 */
function generateUtilityCSS(
  utilityName: string,
  utilityDefinition: Record<string, string>,
  options: CSSGeneratorOptions
): string[] {
  const cssRules: string[] = []
  
  // Parse the utility to check for variants
  const parsed = parseVariant(utilityName)
  
  if (parsed.variants.length > 0) {
    // This is a variant utility, generate variant CSS
    const baseCSS = Object.entries(utilityDefinition)
      .map(([prop, value]) => `${prop}: ${value}`)
      .join('; ')
    
    const variantConfig = options.breakpoints ? { breakpoints: options.breakpoints } : {}
    const variantCSS = generateVariantCSS(utilityName, baseCSS, variantConfig)
    if (variantCSS) {
      cssRules.push(variantCSS)
    }
  } else {
    // This is a base utility, generate normal CSS
    cssRules.push(generateBaseUtilityCSS(utilityName, utilityDefinition, options))
  }
  
  return cssRules
}

/**
 * Generate CSS from utility names with deduplication and media query merging
 */
export function generateCSS(
  utilities: string[],
  options: CSSGeneratorOptions = {}
): string {
  const mergedOptions = { ...DEFAULT_OPTIONS, ...options }
  const { minify, newline } = mergedOptions
  
  // Separate recipes from utilities and deduplicate
  const recipeNames = Array.from(new Set(utilities.filter(utility => utility.startsWith('recipe-'))))
  const utilityNames = Array.from(new Set(utilities.filter(utility => !utility.startsWith('recipe-'))))
  
  const cssRules: string[] = []
  const mediaQueries: Record<string, string[]> = {}
  
  // Generate CSS for regular utilities with deduplication
  for (const utilityName of utilityNames) {
    const parsed = parseVariant(utilityName)
    const baseUtilityName = parsed.baseUtility
    let utilityDefinition = getUtility(baseUtilityName)
    
    // If not found in registry, check if it's an arbitrary value
    if (!utilityDefinition && isArbitraryValue(baseUtilityName)) {
      const parsedArb = parseArbitraryValue(baseUtilityName)
      if (parsedArb) {
        utilityDefinition = generateArbitraryDefinition(parsedArb) || undefined
      }
    }
    
    if (!utilityDefinition) {
      console.warn(`Warning: Utility '${utilityName}' not found in registry`)
      continue
    }
    
    const isResponsive = parsed.variants.some(v => ['sm', 'md', 'lg', 'xl', '2xl'].includes(v))
    
    if (isResponsive) {
      // Handle responsive variants - collect media queries for merging
      const baseCSS = Object.entries(utilityDefinition)
        .map(([prop, value]) => `${prop}: ${value}`)
        .join('; ')
      
      const variantConfig = options.breakpoints ? { breakpoints: options.breakpoints } : {}
      const variantCSS = generateVariantCSS(utilityName, baseCSS, variantConfig)
      
      if (variantCSS) {
        // Extract media query and collect for merging
        const mediaMatch = variantCSS.match(/@media[^{]+\{([^}]+)\}/)
        if (mediaMatch && mediaMatch[1]) {
          const mediaQuery = variantCSS.substring(0, variantCSS.indexOf('{'))
          const cssContent = mediaMatch[1]
          
          if (!mediaQueries[mediaQuery]) {
            mediaQueries[mediaQuery] = []
          }
          mediaQueries[mediaQuery].push(cssContent)
        } else {
          cssRules.push(variantCSS)
        }
      }
    } else {
      // Handle base utilities and non-responsive variants
      const cssArray = generateUtilityCSS(utilityName, utilityDefinition, mergedOptions)
      cssRules.push(...cssArray)
    }
  }
  
  // Generate CSS for recipes with deduplication
  if (recipeNames.length > 0) {
    for (const recipeName of recipeNames) {
      const recipe = defaultRecipes[recipeName]
      if (recipe) {
        const recipeCSS = compileRecipes({ [recipeName]: recipe }, {
          breakpoints: mergedOptions.breakpoints as Record<string, string> || undefined,
        })
        
        // Process recipe CSS for media query merging
        for (const css of recipeCSS) {
          const mediaMatch = css.match(/@media[^{]+\{([^}]+)\}/)
          if (mediaMatch && mediaMatch[1]) {
            const mediaQuery = css.substring(0, css.indexOf('{'))
            const cssContent = mediaMatch[1]
            
            if (!mediaQueries[mediaQuery]) {
              mediaQueries[mediaQuery] = []
            }
            mediaQueries[mediaQuery].push(cssContent)
          } else {
            cssRules.push(css)
          }
        }
      }
    }
  }
  
  // Merge media queries and build final CSS
  let finalCSS: string[] = []
  
  // Add base CSS rules
  finalCSS.push(...cssRules)
  
  // Add merged media queries
  for (const [mediaQuery, rules] of Object.entries(mediaQueries)) {
    const mergedRules = Array.from(new Set(rules)).join(minify ? '' : newline)
    finalCSS.push(`${mediaQuery}{${mergedRules}}`)
  }
  
  if (minify) {
    return finalCSS.join('')
  }
  
  return finalCSS.join(newline! + newline!)
}

/**
 * Generate CSS with header comment
 */
export function generateCSSWithHeader(
  utilities: string[],
  options: CSSGeneratorOptions = {}
): string {
  const mergedOptions = { ...DEFAULT_OPTIONS, ...options }
  const { minify, newline } = mergedOptions
  
  const header = minify 
    ? `/* SagaraUI Generated CSS */`
    : [
        `/*`,
        ` * SagaraUI - The AI-ready styling framework`,
        ` * Generated CSS - ${new Date().toISOString()}`,
        ` * Utilities: ${utilities.length}`,
        ` */`,
        '',
      ].join(newline)
  
  const css = generateCSS(utilities, options)
  
  return header + css
}
