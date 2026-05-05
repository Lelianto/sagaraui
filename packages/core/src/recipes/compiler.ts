/**
 * Recipe compiler for SagaraUI
 * 
 * Compiles recipes into CSS by expanding them to utility classes
 */

import { Recipe, RecipeRegistry } from './types'
import { getUtility } from '../utilities'
import { generateVariantCSS, parseVariant } from '../variants'

/**
 * Compile a single recipe to CSS
 */
export function compileRecipe(
  recipe: Recipe,
  options: {
    className?: string
    breakpoints?: Record<string, string> | undefined
  } = {}
): string[] {
  const className = options.className || recipe.name
  const cssProperties: string[] = []
  const variantCSS: string[] = []
  
  for (const utility of recipe.utilities) {
    // Parse the utility to check for variants
    const parsed = parseVariant(utility)
    
    if (parsed.variants.length > 0) {
      // This is a variant utility, generate variant CSS
      const utilityDefinition = getUtility(parsed.baseUtility)
      
      if (utilityDefinition) {
        const baseCSS = Object.entries(utilityDefinition)
          .map(([prop, value]) => `${prop}: ${value}`)
          .join('; ')
        
        const variantConfig = options.breakpoints ? { breakpoints: options.breakpoints } : {}
        const variantRule = generateVariantCSS(utility, baseCSS, variantConfig)
        
        if (variantRule) {
          // Replace the utility class name with the recipe class name
          const recipeVariantCSS = variantRule.replace(
            new RegExp(`\\.${utility.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/:/g, '\\:')}`, 'g'),
            `.${className.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`
          )
          variantCSS.push(recipeVariantCSS)
        }
      }
    } else {
      // This is a base utility, collect properties
      const utilityDefinition = getUtility(utility)
      
      if (utilityDefinition) {
        for (const [prop, value] of Object.entries(utilityDefinition)) {
          cssProperties.push(`  ${prop}: ${value};`)
        }
      }
    }
  }
  
  const cssRules: string[] = []
  
  // Add base CSS for the recipe if there are properties
  if (cssProperties.length > 0) {
    cssRules.push(`.${className} {\n${cssProperties.join('\n')}\n}`)
  }
  
  // Add variant CSS
  cssRules.push(...variantCSS)
  
  return cssRules
}

/**
 * Compile multiple recipes to CSS
 */
export function compileRecipes(
  recipes: RecipeRegistry,
  options: {
    breakpoints?: Record<string, string> | undefined
  } = {}
): string[] {
  const cssRules: string[] = []
  
  for (const recipe of Object.values(recipes)) {
    const recipeCSS = compileRecipe(recipe, options)
    cssRules.push(...recipeCSS)
  }
  
  return cssRules
}

/**
 * Extract recipe names from class strings
 */
export function extractRecipes(
  classNames: string[],
  recipeRegistry: RecipeRegistry
): string[] {
  const recipes: string[] = []
  
  for (const className of classNames) {
    if (recipeRegistry[className]) {
      recipes.push(className)
    }
  }
  
  return recipes
}

/**
 * Expand recipes to utility classes
 */
export function expandRecipes(
  classNames: string[],
  recipeRegistry: RecipeRegistry
): string[] {
  const expanded: string[] = []
  
  for (const className of classNames) {
    const recipe = recipeRegistry[className]
    
    if (recipe) {
      // This is a recipe, expand to utilities
      expanded.push(...recipe.utilities)
    } else {
      // This is not a recipe, keep as is
      expanded.push(className)
    }
  }
  
  return expanded
}
