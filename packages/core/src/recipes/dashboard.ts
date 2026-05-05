import { Recipe } from './types'

export const dashboardRecipe: Recipe = {
  name: 'recipe-dashboard',
  category: 'layout',
  description: 'A semantic layout recipe for a modern dashboard.',
  utilities: [
    'sg-flex',
    'sg-flex-col',
    'sg-min-h-screen',
    'sg-bg-slate-50',
    'dark:sg-bg-slate-900',
    'sg-text-slate-900',
    'dark:sg-text-slate-50',
  ],
}
