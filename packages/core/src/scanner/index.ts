/**
 * Class scanner for SagaraUI
 * 
 * Scans files for utility classes in:
 * - className=""
 * - class=""
 * - class:list=""
 * - clsx() simple strings
 */

import { readFileSync, readdirSync, statSync } from 'fs'
import { join, extname } from 'path'
import { ScanResult } from '../types'

export interface ScannerOptions {
  include?: string[]
  rootDir?: string
}

const DEFAULT_EXTENSIONS = ['.ts', '.tsx', '.js', '.jsx', '.html']

/**
 * Extract utility classes from file content using enhanced regex patterns
 */
function extractClassesFromContent(content: string): string[] {
  const utilities: string[] = []
  
  // Enhanced regex patterns for complex className patterns
  const patterns = [
    // className="..."
    /className\s*=\s*["'`]([^"'`]*?)["'`]/g,
    // class="..."
    /class\s*=\s*["'`]([^"'`]*?)["'`]/g,
    // class:list="..."
    /class:list\s*=\s*["'`]([^"'`]*?)["'`]/g,
    
    // Enhanced clsx patterns
    // clsx("string")
    /clsx\s*\(\s*["'`]([^"'`]*?)["'`](?:\s*,\s*["'`]([^"'`]*?)["'`])*\s*\)/g,
    // clsx("string", condition && "conditional")
    /clsx\s*\([^)]*?["'`]([^"'`]*?)["'`][^)]*?\)/g,
    // clsx({ "class-name": condition })
    /clsx\s*\(\s*\{[^}]*?\}[^)]*?\)/g,
    
    // Template literals
    /className\s*=\s*{`([^`]*?)`}/g,
    /class\s*=\s*{`([^`]*?)`}/g,
    
    // Array expressions
    /className\s*=\s*\{\s*\[([^\]]*?)\]\s*\}/g,
    /class\s*=\s*\{\s*\[([^\]]*?)\]\s*\}/g,
    
    // Conditional expressions
    /className\s*=\s*\{[^}]*?\?[^}]*?["'`]([^"'`]*?)["'`][^}]*?\s*:\s*[^}]*?["'`]([^"'`]*?)["'`][^}]*?\}/g,
    
    // Nested expressions
    /className\s*=\s*\{[^}]*?["'`]([^"'`]*?)["'`][^}]*?\}/g,
    /class\s*=\s*\{[^}]*?["'`]([^"'`]*?)["'`][^}]*?\}/g,
  ]
  
  for (const pattern of patterns) {
    let match
    while ((match = pattern.exec(content)) !== null) {
      // Handle multiple capture groups
      const classStrings = match.slice(1).filter(Boolean)
      
      for (const classString of classStrings) {
        if (classString) {
          // Split by spaces and filter for sagara utilities
          const classes = classString
            .split(/\s+/)
            .filter(cls => {
              // Remove trailing commas, quotes, and braces
              const cleanCls = cls.replace(/[,\s'"]/g, '')
              
              if (!cleanCls) return false
              
              // Base utilities: sg-*
              if (cleanCls.startsWith('sg-') && cleanCls.length > 3) return true
              
              // Variant utilities: sm:sg-*, md:sg-*, lg:sg-*, hover:sg-*, dark:sg-*
              const variantPrefixes = ['sm:', 'md:', 'lg:', 'hover:', 'dark:']
              if (variantPrefixes.some(prefix => 
                cleanCls.startsWith(prefix) && 
                cleanCls.substring(prefix.length).startsWith('sg-') && 
                cleanCls.length > prefix.length + 3
              )) return true
              
              // Recipe utilities: recipe-*
              if (cleanCls.startsWith('recipe-') && cleanCls.length > 7) return true
              
              return false
            })
            .map(cls => cls.replace(/[,\s'"]/g, '')) // Clean up each class
          utilities.push(...classes)
        }
      }
    }
  }
  
  return utilities
}

/**
 * Scan a single file for utility classes
 */
function scanFile(filePath: string): string[] {
  try {
    const content = readFileSync(filePath, 'utf-8')
    return extractClassesFromContent(content)
  } catch (error) {
    console.warn(`Warning: Could not read file ${filePath}:`, error)
    return []
  }
}

/**
 * Recursively get all files in directory
 */
function getAllFiles(dir: string, extensions: string[]): string[] {
  const files: string[] = []
  
  try {
    const items = readdirSync(dir)
    
    for (const item of items) {
      const fullPath = join(dir, item)
      const stat = statSync(fullPath)
      
      if (stat.isDirectory()) {
        // Skip node_modules and other common ignore directories
        if (!['node_modules', '.git', '.next', 'dist', 'build', '.turbo'].includes(item)) {
          files.push(...getAllFiles(fullPath, extensions))
        }
      } else if (stat.isFile()) {
        const ext = extname(fullPath)
        if (extensions.includes(ext)) {
          files.push(fullPath)
        }
      }
    }
  } catch (error) {
    console.warn(`Warning: Could not read directory ${dir}:`, error)
  }
  
  return files
}

/**
 * Main scanner function
 */
export function scanUtilities(options: ScannerOptions = {}): ScanResult {
  const {
    include = DEFAULT_EXTENSIONS,
    rootDir = process.cwd(),
  } = options
  
  const files = getAllFiles(rootDir, include)
  const allUtilities: string[] = []
  
  console.log(`Scanning ${files.length} files...`)
  
  for (const file of files) {
    const utilities = scanFile(file)
    allUtilities.push(...utilities)
  }
  
  // Remove duplicates while preserving order
  const uniqueUtilities = Array.from(new Set(allUtilities))
  
  console.log(`Found ${uniqueUtilities.length} unique utilities`)
  
  return {
    files,
    utilities: uniqueUtilities,
  }
}
