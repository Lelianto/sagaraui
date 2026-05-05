/**
 * Container recipe for SagaraUI
 * 
 * A semantic container component that maps to utility classes
 */

import { Recipe } from './types'

export const containerRecipe: Recipe = {
  name: 'recipe-container',
  utilities: [
    'sg-w-full',
    'sg-mx-auto',
    'sg-p-4',
    'sg-p-6',
    'sg-p-8',
    'sg-max-w-7xl',
  ],
  description: 'A responsive container with max-width and centered layout',
  category: 'layout',
}
