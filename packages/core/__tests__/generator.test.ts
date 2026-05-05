import { describe, it, expect } from 'vitest'
import { generateCSS, generateCSSWithHeader } from '../src/generator'

describe('CSS Generator', () => {
  describe('Basic Utility Generation', () => {
    it('should generate CSS for basic utilities', () => {
      const utilities = ['sg-flex', 'sg-p-4', 'sg-rounded']
      const css = generateCSS(utilities)
      
      expect(css).toMatchInlineSnapshot(`
        ".sg-flex {
          display: flex;
        }

        .sg-p-4 {
          padding: 16px;
        }

        .sg-rounded {
          border-radius: 8px;
        }"
      `)
    })

    it('should handle duplicate utilities', () => {
      const utilities = ['sg-flex', 'sg-p-4', 'sg-flex', 'sg-p-4']
      const css = generateCSS(utilities)
      
      expect(css).toMatchInlineSnapshot(`
        ".sg-flex {
          display: flex;
        }

        .sg-p-4 {
          padding: 16px;
        }"
      `)
    })

    it('should generate minified CSS', () => {
      const utilities = ['sg-flex', 'sg-p-4']
      const css = generateCSS(utilities, { minify: true })
      
      expect(css).toBe('.sg-flex{display:flex}.sg-p-4{padding:16px}')
    })
  })

  describe('Responsive Variants', () => {
    it('should generate responsive CSS with media queries', () => {
      const utilities = ['sm:sg-flex', 'md:sg-p-4', 'lg:sg-rounded']
      const breakpoints = {
        sm: '640px',
        md: '768px', 
        lg: '1024px'
      }
      const css = generateCSS(utilities, { breakpoints })
      
      expect(css).toContain('@media (min-width: 640px)')
      expect(css).toContain('@media (min-width: 768px)')
      expect(css).toContain('@media (min-width: 1024px)')
    })

    it('should merge duplicate media queries', () => {
      const utilities = ['sm:sg-flex', 'sm:sg-p-4', 'sm:sg-rounded']
      const breakpoints = { sm: '640px' }
      const css = generateCSS(utilities, { breakpoints })
      
      // Should have only one @media rule for sm breakpoint
      const mediaQueryCount = (css.match(/@media \([^)]+\)/g) || []).length
      expect(mediaQueryCount).toBe(1)
    })
  })

  describe('Recipe System', () => {
    it('should generate CSS for recipes', () => {
      const utilities = ['recipe-card', 'recipe-button']
      const css = generateCSS(utilities)
      
      expect(css).toContain('.recipe-card')
      expect(css).toContain('.recipe-button')
    })

    it('should handle mixed utilities and recipes', () => {
      const utilities = ['sg-flex', 'recipe-card', 'sg-p-4', 'recipe-button']
      const css = generateCSS(utilities)
      
      expect(css).toContain('.sg-flex')
      expect(css).toContain('.sg-p-4')
      expect(css).toContain('.recipe-card')
      expect(css).toContain('.recipe-button')
    })
  })

  describe('CSS Header Generation', () => {
    it('should include header with metadata', () => {
      const utilities = ['sg-flex', 'sg-p-4']
      const css = generateCSSWithHeader(utilities)
      
      expect(css).toContain('SagaraUI - The AI-ready styling framework')
      expect(css).toContain('Utilities: 2')
      expect(css).toContain(new Date().toISOString().split('T')[0])
    })

    it('should generate minified header', () => {
      const utilities = ['sg-flex']
      const css = generateCSSWithHeader(utilities, { minify: true })
      
      expect(css).toBe('/* SagaraUI Generated CSS */.sg-flex{display:flex}')
    })
  })

  describe('Error Handling', () => {
    it('should handle unknown utilities gracefully', () => {
      const utilities = ['sg-unknown', 'sg-flex']
      const css = generateCSS(utilities)
      
      expect(css).toContain('.sg-flex')
      expect(css).not.toContain('.sg-unknown')
    })

    it('should handle empty utilities array', () => {
      const utilities: string[] = []
      const css = generateCSS(utilities)
      
      expect(css).toBe('')
    })
  })
})
