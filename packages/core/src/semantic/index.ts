/**
 * AI Semantic Abstraction Layer
 * 
 * Provides translation between natural language intent and SagaraUI classes
 * Prepares the foundation for future LLM integration
 */

import { generateTokenExports, TokenExports } from '../tokens'
import { SagaraUITheme } from '../config'

export interface PromptMapping {
  intent: string
  keywords: string[]
  suggestedClasses: string[]
  suggestedRecipes: string[]
}

/**
 * Foundation mapping between intent and UI classes
 */
export const basePromptMappings: PromptMapping[] = [
  {
    intent: 'primary action button',
    keywords: ['button', 'primary', 'action', 'submit', 'click'],
    suggestedClasses: ['sg-bg-blue-500', 'sg-text-white', 'hover:sg-bg-blue-600', 'sg-px-4', 'sg-py-2', 'sg-rounded-md'],
    suggestedRecipes: ['recipe-button'],
  },
  {
    intent: 'content container',
    keywords: ['container', 'wrapper', 'main', 'layout', 'centered'],
    suggestedClasses: ['sg-container', 'sg-mx-auto', 'sg-px-4'],
    suggestedRecipes: ['recipe-container'],
  },
  {
    intent: 'information card',
    keywords: ['card', 'box', 'panel', 'surface'],
    suggestedClasses: ['sg-bg-white', 'dark:sg-bg-slate-800', 'sg-shadow-md', 'sg-rounded-lg', 'sg-p-6'],
    suggestedRecipes: ['recipe-card'],
  },
  {
    intent: 'dashboard layout',
    keywords: ['dashboard', 'admin', 'panel', 'app layout'],
    suggestedClasses: ['sg-flex', 'sg-min-h-screen', 'sg-bg-slate-50', 'dark:sg-bg-slate-900'],
    suggestedRecipes: ['recipe-dashboard'],
  }
]

/**
 * Generate context package for LLM
 */
export function generateLLMContext(theme?: SagaraUITheme) {
  const tokens = generateTokenExports(theme)
  
  return {
    systemPrompt: `You are an expert SagaraUI developer. SagaraUI is a utility-first CSS framework (similar to Tailwind CSS) prefixed with 'sg-'. Use the provided token exports to understand available utility classes and recipes. Always prioritize using recipes for common components and utilities for custom layouts.`,
    context: {
      version: tokens.version,
      availableRecipes: Object.keys(tokens.recipes),
      availableUtilityCategories: Object.keys(tokens.utilities),
      variants: tokens.variants,
      promptMappings: basePromptMappings
    }
  }
}
