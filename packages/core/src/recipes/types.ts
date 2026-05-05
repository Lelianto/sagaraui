/**
 * Recipe system types for SagaraUI
 * 
 * Recipes are semantic abstractions that map to utility classes
 */

export interface Recipe {
  name: string
  utilities: string[]
  description?: string
  category?: string
}

export interface RecipeRegistry {
  [recipeName: string]: Recipe
}

export interface RecipeConfig {
  recipes?: RecipeRegistry
  customRecipes?: RecipeRegistry
}
