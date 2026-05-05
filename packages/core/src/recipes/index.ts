/**
 * Recipe system for SagaraUI
 * 
 * Combines all recipes and provides compilation utilities
 */

import { RecipeRegistry } from './types'
import { cardRecipe } from './card'
import { buttonRecipe } from './button'
import { containerRecipe } from './container'
import { dashboardRecipe } from './dashboard'
import { compileRecipes, extractRecipes, expandRecipes } from './compiler'

/**
 * Default recipe registry containing all built-in recipes
 */
export const defaultRecipes: RecipeRegistry = {
  [cardRecipe.name]: cardRecipe,
  [buttonRecipe.name]: buttonRecipe,
  [containerRecipe.name]: containerRecipe,
  [dashboardRecipe.name]: dashboardRecipe,
}

/**
 * Get all recipe names from the registry
 */
export function getRecipeNames(): string[] {
  return Object.keys(defaultRecipes)
}

/**
 * Check if a recipe exists in the registry
 */
export function hasRecipe(recipeName: string): boolean {
  return recipeName in defaultRecipes
}

/**
 * Get recipe by name
 */
export function getRecipe(recipeName: string) {
  return defaultRecipes[recipeName]
}

/**
 * Merge custom recipes with default recipes
 */
export function mergeRecipes(customRecipes: RecipeRegistry): RecipeRegistry {
  return {
    ...defaultRecipes,
    ...customRecipes,
  }
}

// Export for convenience
export {
  cardRecipe,
  buttonRecipe,
  containerRecipe,
  dashboardRecipe,
  compileRecipes,
  extractRecipes,
  expandRecipes,
}

// Export types
export type { Recipe, RecipeRegistry, RecipeConfig } from './types'
