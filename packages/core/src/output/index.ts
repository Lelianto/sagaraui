/**
 * File output system for SagaraUI
 * 
 * Handles writing generated CSS to .sagara/sagara.css
 */

import { writeFileSync, mkdirSync, existsSync } from 'fs'
import { dirname } from 'path'

export interface OutputOptions {
  outputPath?: string
  createDir?: boolean
  overwrite?: boolean
}

const DEFAULT_OPTIONS: OutputOptions = {
  outputPath: '.sagara/sagara.css',
  createDir: true,
  overwrite: true,
}

/**
 * Write CSS to file
 */
export function writeCSSFile(
  css: string,
  options: OutputOptions = {}
): void {
  const mergedOptions = { ...DEFAULT_OPTIONS, ...options }
  const { outputPath, createDir, overwrite } = mergedOptions
  
  if (!outputPath) {
    throw new Error('Output path is required')
  }
  
  // Create directory if it doesn't exist
  if (createDir) {
    const dir = dirname(outputPath)
    if (!existsSync(dir)) {
      mkdirSync(dir, { recursive: true })
      console.log(`Created directory: ${dir}`)
    }
  }
  
  // Check if file exists and overwrite is disabled
  if (!overwrite && existsSync(outputPath)) {
    throw new Error(`File already exists: ${outputPath}`)
  }
  
  try {
    writeFileSync(outputPath, css, 'utf-8')
    console.log(`Generated CSS file: ${outputPath}`)
  } catch (error) {
    throw new Error(`Failed to write CSS file: ${error}`)
  }
}

/**
 * Get the default output path
 */
export function getDefaultOutputPath(): string {
  return DEFAULT_OPTIONS.outputPath!
}
