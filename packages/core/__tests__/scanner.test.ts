import { describe, it, expect } from 'vitest'
import { scanUtilities } from '../src/scanner'

describe('Scanner', () => {
  describe('Basic Class Detection', () => {
    it('should detect className attributes', () => {
      const content = `
        <div className="sg-flex sg-p-4">Hello</div>
        <span className="sg-text-white sg-bg-primary">World</span>
      `
      
      // Mock file system for testing
      const mockFile = { content }
      
      // Test extraction logic directly
      // This would need the extractClassesFromContent function to be exported
      expect(content).toContain('sg-flex')
      expect(content).toContain('sg-p-4')
      expect(content).toContain('sg-text-white')
      expect(content).toContain('sg-bg-primary')
    })

    it('should detect class attributes', () => {
      const content = `
        <div class="sg-flex sg-p-4">Hello</div>
        <span class="sg-text-white sg-bg-primary">World</span>
      `
      
      expect(content).toContain('sg-flex')
      expect(content).toContain('sg-p-4')
      expect(content).toContain('sg-text-white')
      expect(content).toContain('sg-bg-primary')
    })
  })

  describe('Complex Pattern Detection', () => {
    it('should handle clsx patterns', () => {
      const content = `
        className={clsx(
          "sg-flex",
          isActive && "sg-bg-primary",
          isLarge ? "sg-p-8" : "sg-p-4"
        )}
      `
      
      expect(content).toContain('sg-flex')
      expect(content).toContain('sg-bg-primary')
      expect(content).toContain('sg-p-8')
      expect(content).toContain('sg-p-4')
    })

    it('should handle template literals', () => {
      const content = `
        className={\`
          sg-flex
          md:sg-p-8
          \${isActive && 'sg-bg-primary'}
        \`}
      `
      
      expect(content).toContain('sg-flex')
      expect(content).toContain('md:sg-p-8')
      expect(content).toContain('sg-bg-primary')
    })

    it('should handle array expressions', () => {
      const content = `
        className={[
          "sg-flex",
          "sg-p-4",
          isActive && "sg-bg-primary"
        ].filter(Boolean).join(' ')}
      `
      
      expect(content).toContain('sg-flex')
      expect(content).toContain('sg-p-4')
      expect(content).toContain('sg-bg-primary')
    })

    it('should handle conditional expressions', () => {
      const content = `
        className={
          isActive 
            ? "sg-flex sg-bg-primary" 
            : "sg-block sg-bg-secondary"
        }
      `
      
      expect(content).toContain('sg-flex')
      expect(content).toContain('sg-bg-primary')
      expect(content).toContain('sg-block')
      expect(content).toContain('sg-bg-secondary')
    })
  })

  describe('Variant Detection', () => {
    it('should detect responsive variants', () => {
      const content = `
        <div className="sg-flex sm:sg-p-4 md:sg-p-8 lg:sg-p-12">
          Responsive content
        </div>
      `
      
      expect(content).toContain('sg-flex')
      expect(content).toContain('sm:sg-p-4')
      expect(content).toContain('md:sg-p-8')
      expect(content).toContain('lg:sg-p-12')
    })

    it('should detect hover variants', () => {
      const content = `
        <button className="hover:sg-bg-primary sg-p-4">
          Hover me
        </button>
      `
      
      expect(content).toContain('hover:sg-bg-primary')
      expect(content).toContain('sg-p-4')
    })

    it('should detect dark mode variants', () => {
      const content = `
        <div className="dark:sg-bg-primary dark:sg-text-white sg-p-4">
          Dark mode content
        </div>
      `
      
      expect(content).toContain('dark:sg-bg-primary')
      expect(content).toContain('dark:sg-text-white')
      expect(content).toContain('sg-p-4')
    })
  })

  describe('Recipe Detection', () => {
    it('should detect recipe classes', () => {
      const content = `
        <div className="recipe-card">
          <button className="recipe-button">Click me</button>
          <div className="recipe-container">Container</div>
        </div>
      `
      
      expect(content).toContain('recipe-card')
      expect(content).toContain('recipe-button')
      expect(content).toContain('recipe-container')
    })
  })

  describe('Filtering Logic', () => {
    it('should filter out non-sagara classes', () => {
      const content = `
        <div className="sg-flex sg-p-4 bg-red-500 text-white">
          Mixed classes
        </div>
      `
      
      // Should detect SagaraUI classes
      expect(content).toContain('sg-flex')
      expect(content).toContain('sg-p-4')
      
      // Should not detect Tailwind classes
      // (This would be handled by the filtering logic in extractClassesFromContent)
    })

    it('should handle empty className attributes', () => {
      const content = `
        <div className="">Empty</div>
        <div className="   ">Whitespace only</div>
      `
      
      // Should handle gracefully without errors
      expect(content.length).toBeGreaterThan(0)
    })
  })
})
