/**
 * Button recipe for SagaraUI
 * 
 * A semantic button component that maps to utility classes
 */

import { Recipe } from './types'

export const buttonRecipe: Recipe = {
  name: 'recipe-button',
  utilities: [
    'sg-p-2',
    'sg-p-4',
    'sg-rounded',
    'sg-bg-primary',
    'sg-text-primary',
    'sg-font-semibold',
    'sg-border-0',
    'sg-cursor-pointer',
    'sg-transition-colors',
  ],
  description: 'A styled button component with primary background and hover states',
  category: 'interactive',
}
