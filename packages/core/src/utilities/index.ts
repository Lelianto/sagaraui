/**
 * Centralized utility registry for SagaraUI
 * 
 * This file merges all utility modules into a single registry
 */

import { UtilityRegistry } from '../types'
import { displayUtilities } from './display'
import { flexUtilities } from './flex'
import { spacingUtilities } from './spacing'
import { gapUtilities } from './gap'
import { radiusUtilities } from './radius'
import { widthUtilities } from './width'
import { defaultColorUtilities, generateColorUtilities } from './colors'

/**
 * Complete utility registry containing all supported utilities
 */
export const utilities: UtilityRegistry = {
  ...displayUtilities,
  ...flexUtilities,
  ...spacingUtilities,
  ...gapUtilities,
  ...radiusUtilities,
  ...widthUtilities,
  ...defaultColorUtilities,
  'sg-h-16': { height: '64px' },
  'sg-h-12': { height: '48px' },
  'sg-min-h-screen': { 'min-height': '100vh' },
  'sg-w-16': { width: '64px' },
  'sg-w-12': { width: '48px' },
  'sg-max-w-4xl': { 'max-width': '56rem' },
  'sg-max-w-md': { 'max-width': '28rem' },
  'sg-max-w-3xl': { 'max-width': '48rem' },
  'sg-max-w-2xl': { 'max-width': '42rem' },
  'sg-max-w-6xl': { 'max-width': '72rem' },
  'sg-rounded-2xl': { 'border-radius': '16px' },
  'sg-rounded-xl': { 'border-radius': '12px' },
  'sg-bg-white': { 'background-color': '#ffffff' },
  'sg-container': { width: '100%', 'max-width': '1200px', margin: '0 auto' },
  'sg-mx-auto': { 'margin-left': 'auto', 'margin-right': 'auto' },
  'sg-text-white': { color: '#ffffff' },
  'sg-text-center': { 'text-align': 'center' },
  'sg-text-sm': { 'font-size': '14px' },
  'sg-text-lg': { 'font-size': '18px' },
  'sg-text-xl': { 'font-size': '20px' },
  'sg-text-2xl': { 'font-size': '24px' },
  'sg-text-4xl': { 'font-size': '36px' },
  'sg-text-6xl': { 'font-size': '60px' },
  'sg-font-bold': { 'font-weight': '700' },
  'sg-font-sans': { 'font-family': '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Helvetica Neue", Arial, sans-serif' },
  'sg-font-serif': { 'font-family': '"Crimson Text", "Georgia", "Times New Roman", serif' },
  'sg-font-mono': { 'font-family': '"JetBrains Mono", "Fira Code", "SF Mono", "Monaco", "Inconsolata", "Roboto Mono", "Source Code Pro", monospace' },
  'sg-font-display': { 'font-family': '"Cal Sans", "Inter", "Helvetica Neue", Arial, sans-serif' },
  'sg-font-body': { 'font-family': '"Inter", "Helvetica Neue", "Arial", sans-serif' },
  'sg-font-heading': { 'font-family': '"Inter", "Helvetica Neue", "Arial", sans-serif', 'font-weight': '700' },
  'sg-block': { display: 'block' },
  'sg-inline-flex': { display: 'inline-flex' },
  'sg-shadow-lg': { 'box-shadow': '0 10px 15px -3px rgba(0, 0, 0, 0.1)' },
  'sg-shadow-xl': { 'box-shadow': '0 20px 25px -5px rgba(0, 0, 0, 0.1)' },
  'sg-shadow-md': { 'box-shadow': '0 4px 6px -1px rgba(0, 0, 0, 0.1)' },
  'sg-grid': { display: 'grid' },
  'sg-grid-cols-1': { 'grid-template-columns': 'repeat(1, minmax(0, 1fr))' },
  'sg-mb-2': { 'margin-bottom': '8px' },
  'sg-mb-4': { 'margin-bottom': '16px' },
  'sg-mb-6': { 'margin-bottom': '24px' },
  'sg-mb-8': { 'margin-bottom': '32px' },
  'sg-mb-12': { 'margin-bottom': '48px' },
  'sg-px-6': { 'padding-left': '24px', 'padding-right': '24px' },
  'sg-py-3': { 'padding-top': '12px', 'padding-bottom': '12px' },
  'sg-py-20': { 'padding-top': '80px', 'padding-bottom': '80px' },
  'sg-p-8': { padding: '32px' },
  'sg-border': { border: '1px solid #e5e7eb' },
  'sg-cursor-pointer': { cursor: 'pointer' },
  'sg-cursor-default': { cursor: 'default' },
  'sg-pointer-events-none': { 'pointer-events': 'none' },
  'sg-pointer-events-auto': { 'pointer-events': 'auto' },
  'sg-flex-wrap': { 'flex-wrap': 'wrap' },
  'sg-flex-nowrap': { 'flex-wrap': 'nowrap' },
  'sg-flex-row': { 'flex-direction': 'row' },
  'sg-flex-col': { 'flex-direction': 'column' },
  'sg-font-semibold': { 'font-weight': '600' },
  'sg-transition-colors': { 'transition': 'color 0.2s ease-in-out, background-color 0.2s ease-in-out, border-color 0.2s ease-in-out' },
  'sg-bg-cyan-500': { 'background-color': '#06b6d4' },
  'sg-bg-blue-500': { 'background-color': '#3b82f6' },
  'sg-bg-slate-800': { 'background-color': '#1e293b' },
  'sg-bg-slate-100': { 'background-color': '#f1f5f9' },
  'sg-text-slate-300': { 'color': '#cbd5e1' },
  'sg-text-slate-600': { 'color': '#475569' },
  'sg-px-4': { 'padding-left': '16px', 'padding-right': '16px' },
  'sg-py-2': { 'padding-top': '8px', 'padding-bottom': '8px' },
  'sg-hover:bg-slate-700': { 'background-color': '#334155' },
  'sg-hover:bg-slate-200': { 'background-color': '#e2e8f0' },
}

/**
 * Generate utilities from theme configuration
 */
export function generateUtilitiesFromTheme(theme: any): UtilityRegistry {
  const colorUtilities = theme.colors ? generateColorUtilities(theme.colors) : {}
  
  return {
    ...displayUtilities,
    ...flexUtilities,
    ...spacingUtilities,
    ...gapUtilities,
    ...radiusUtilities,
    ...widthUtilities,
    ...colorUtilities,
    'sg-h-16': { height: '64px' },
    'sg-h-12': { height: '48px' },
    'sg-min-h-screen': { 'min-height': '100vh' },
    'sg-container': { width: '100%', 'max-width': '1200px', margin: '0 auto' },
    'sg-mx-auto': { 'margin-left': 'auto', 'margin-right': 'auto' },
    'sg-text-white': { color: '#ffffff' },
    'sg-text-center': { 'text-align': 'center' },
    'sg-text-sm': { 'font-size': '14px' },
    'sg-text-lg': { 'font-size': '18px' },
    'sg-text-xl': { 'font-size': '20px' },
    'sg-text-2xl': { 'font-size': '24px' },
    'sg-text-4xl': { 'font-size': '36px' },
    'sg-text-6xl': { 'font-size': '60px' },
    'sg-font-bold': { 'font-weight': '700' },
    'sg-font-sans': { 'font-family': '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Helvetica Neue", Arial, sans-serif' },
    'sg-font-serif': { 'font-family': '"Crimson Text", "Georgia", "Times New Roman", serif' },
    'sg-font-mono': { 'font-family': '"JetBrains Mono", "Fira Code", "SF Mono", "Monaco", "Inconsolata", "Roboto Mono", "Source Code Pro", monospace' },
    'sg-font-display': { 'font-family': '"Cal Sans", "Inter", "Helvetica Neue", Arial, sans-serif' },
    'sg-font-body': { 'font-family': '"Inter", "Helvetica Neue", "Arial", sans-serif' },
    'sg-font-heading': { 'font-family': '"Inter", "Helvetica Neue", "Arial", sans-serif', 'font-weight': '700' },
    'sg-block': { display: 'block' },
    'sg-inline-flex': { display: 'inline-flex' },
    'sg-shadow-lg': { 'box-shadow': '0 10px 15px -3px rgba(0, 0, 0, 0.1)' },
    'sg-shadow-xl': { 'box-shadow': '0 20px 25px -5px rgba(0, 0, 0, 0.1)' },
    'sg-shadow-md': { 'box-shadow': '0 4px 6px -1px rgba(0, 0, 0, 0.1)' },
    'sg-grid': { display: 'grid' },
    'sg-grid-cols-1': { 'grid-template-columns': 'repeat(1, minmax(0, 1fr))' },
    'sg-mb-2': { 'margin-bottom': '8px' },
    'sg-mb-4': { 'margin-bottom': '16px' },
    'sg-mb-6': { 'margin-bottom': '24px' },
    'sg-mb-8': { 'margin-bottom': '32px' },
    'sg-mb-12': { 'margin-bottom': '48px' },
    'sg-px-6': { 'padding-left': '24px', 'padding-right': '24px' },
    'sg-py-3': { 'padding-top': '12px', 'padding-bottom': '12px' },
    'sg-py-20': { 'padding-top': '80px', 'padding-bottom': '80px' },
    'sg-p-8': { padding: '32px' },
    'sg-border': { border: '1px solid #e5e7eb' },
    'sg-cursor-pointer': { cursor: 'pointer' },
    'sg-cursor-default': { cursor: 'default' },
    'sg-pointer-events-none': { 'pointer-events': 'none' },
    'sg-pointer-events-auto': { 'pointer-events': 'auto' },
    'sg-flex-wrap': { 'flex-wrap': 'wrap' },
    'sg-flex-nowrap': { 'flex-wrap': 'nowrap' },
    'sg-flex-row': { 'flex-direction': 'row' },
    'sg-flex-col': { 'flex-direction': 'column' },
    'sg-font-semibold': { 'font-weight': '600' },
    'sg-transition-colors': { 'transition': 'color 0.2s ease-in-out, background-color 0.2s ease-in-out, border-color 0.2s ease-in-out' },
    'sg-bg-cyan-500': { 'background-color': '#06b6d4' },
    'sg-bg-blue-500': { 'background-color': '#3b82f6' },
    'sg-bg-slate-800': { 'background-color': '#1e293b' },
    'sg-bg-slate-100': { 'background-color': '#f1f5f9' },
    'sg-text-slate-300': { 'color': '#cbd5e1' },
    'sg-text-slate-600': { 'color': '#475569' },
    'sg-px-4': { 'padding-left': '16px', 'padding-right': '16px' },
    'sg-py-2': { 'padding-top': '8px', 'padding-bottom': '8px' },
    'sg-hover:bg-slate-700': { 'background-color': '#334155' },
    'sg-hover:bg-slate-200': { 'background-color': '#e2e8f0' },
  }
}

/**
 * Get all utility names from the registry
 */
export function getUtilityNames(): string[] {
  return Object.keys(utilities)
}

/**
 * Check if a utility exists in the registry
 */
export function hasUtility(utilityName: string): boolean {
  return utilityName in utilities
}

/**
 * Get utility definition by name
 */
export function getUtility(utilityName: string) {
  return utilities[utilityName]
}
