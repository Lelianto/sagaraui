# SagaraUI

<div align="center">

![SagaraUI Logo](./logo.png)

**The AI-ready styling framework**

[![npm](https://img.shields.io/npm/v/sagaraui.svg)](https://www.npmjs.com/package/sagaraui)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

A modern, utility-first CSS framework designed for AI-powered development. Built with TypeScript, optimized for performance, and ready for the future of web development.

</div>

## ✨ Features

- 🤖 **AI-Ready** - Designed from the ground up to work seamlessly with AI-powered development tools
- ⚡ **Zero Runtime** - Generate static CSS files at build time with no runtime overhead
- 🎨 **Utility-First** - Build faster with atomic utility classes that can be composed into complex designs
- 📱 **Responsive** - Built-in responsive variants with mobile-first design approach
- 🌙 **Dark Mode** - First-class dark mode support with semantic variants
- 🎯 **TypeScript** - Full TypeScript support with autocomplete and type safety
- ⚙️ **Configurable** - Flexible configuration system with theme customization
- 🔧 **Extensible** - Plugin architecture and recipe system for reusable components
- 🎨 **Recipes** - Semantic component patterns for AI-friendly abstractions
- 📊 **Token Exports** - Machine-readable token exports for AI integration

## 🚀 Quick Start

### Installation

```bash
npm install sagaraui
```

### Basic Usage

1. **Add utilities to your components**

```tsx
import React from 'react'

export default function Component() {
  return (
    <div className="sg-flex sg-items-center sg-p-4 sg-gap-4 sg-rounded">
      <div className="sg-w-full sg-p-2 sg-rounded sg-bg-primary sg-text-primary">
        Hello SagaraUI
      </div>
    </div>
  )
}
```

2. **Build the CSS**

```bash
npx sagara build
```

3. **Import the generated CSS**

```css
/* In your main CSS file */
@import url('./.sagara/sagara.css');
```

## 📖 Documentation

### Configuration

Create a `sagara.config.ts` file in your project root:

```typescript
import { defineConfig } from 'sagaraui'

export default defineConfig({
  theme: {
    colors: {
      primary: '#2563eb',
      secondary: '#7c3aed',
      background: '#ffffff',
      foreground: '#0f172a',
      muted: '#f8fafc',
      accent: '#f1f5f9',
    },
    spacing: {
      '1': '4px',
      '2': '8px',
      '4': '16px',
      '8': '32px',
    },
    radius: {
      'DEFAULT': '8px',
      'lg': '16px',
      'xl': '24px',
    },
    breakpoints: {
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    },
  },
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
})
```

### Responsive Design

Use responsive variants to build adaptive layouts:

```tsx
<div className="sg-flex sg-flex-col md:sg-flex-row lg:sg-flex-row-reverse">
  <div className="sg-w-full md:sg-w-1/2 lg:sg-w-1/3">
    Sidebar
  </div>
  <div className="sg-w-full md:sg-w-1/2 lg:sg-w-2/3">
    Main content
  </div>
</div>
```

### Dark Mode

Add dark mode support with semantic variants:

```tsx
<div className="sg-bg-background dark:sg-bg-foreground sg-text-foreground dark:sg-text-background">
  <h1 className="sg-text-2xl sg-font-bold">Adaptive heading</h1>
  <p className="sg-text-muted-foreground dark:sg-text-muted">
    Adaptive text color
  </p>
</div>
```

### Hover States

Add interactive hover effects:

```tsx
<button className="sg-bg-primary hover:sg-bg-primary/90 sg-text-primary-foreground hover:sg-scale-105 sg-transition-all">
  Interactive button
</button>
```

### Recipe System

Use semantic recipes for reusable component patterns:

```tsx
<div className="recipe-card">
  <h3 className="sg-text-xl sg-font-bold">Card Title</h3>
  <p className="sg-text-muted-foreground">Card content</p>
</div>

<button className="recipe-button">
  Action Button
</button>

<div className="recipe-container">
  <div className="sg-max-w-4xl sg-mx-auto sg-p-4">
    Centered content
  </div>
</div>
```

### AI Integration

Access machine-readable token exports for AI systems:

```typescript
import { generateTokenExports } from 'sagaraui'

const tokens = generateTokenExports()
// Returns structured data for AI systems:
// {
//   version: '0.0.1',
//   framework: 'sagaraui',
//   tokens: { colors: {...}, spacing: {...}, radius: {...} },
//   utilities: { display: {...}, flex: {...}, spacing: {...} },
//   recipes: { 'recipe-card': {...}, 'recipe-button': {...} },
//   variants: { responsive: [...], interactive: [...], state: [...] }
// }
```

## 🎯 Supported Utilities

### Display
```tsx
<div className="sg-flex">Flex layout</div>
<div className="sg-block">Block display</div>
<div className="sg-hidden">Hidden element</div>
```

### Width
```tsx
<div className="sg-w-full">Full width (100%)</div>
```

### Colors
```tsx
<div className="sg-bg-primary">Primary background</div>
<div className="sg-text-primary">Primary text</div>
<div className="sg-border-primary">Primary border</div>
<div className="sg-bg-accent">Accent background</div>
<div className="sg-text-muted">Muted text</div>
```

### Variants
```tsx
<!-- Responsive -->
<div className="sg-flex md:sg-flex-col lg:sg-flex-row">Responsive layout</div>

<!-- Hover -->
<button className="sg-bg-primary hover:sg-bg-primary/90">Hover effect</button>

<!-- Dark Mode -->
<div className="sg-bg-background dark:sg-bg-foreground">Dark mode support</div>
```

## 🏗️ Architecture

SagaraUI is built with a modular, scalable architecture:

```
packages/
├── core/           # Core engine (scanner, parser, generator, variants, recipes)
├── cli/            # CLI tool with ora and chalk
├── preset-default/ # Default theme
└── types/          # TypeScript types

apps/
└── playground/     # Modern landing page

docs/
└── documentation/  # Documentation

examples/
└── example-projects/ # Example projects
```

### Core Components

- **Scanner**: Extracts utility classes from source files using regex patterns
- **Parser**: Validates and deduplicates utilities with variant support
- **Generator**: Converts utilities to optimized CSS with responsive variants
- **Variants**: Handles responsive, hover, and dark mode variants
- **Recipes**: Semantic component system for AI-friendly abstractions
- **Output**: Writes CSS files to disk with automatic directory creation

## 🛠️ CLI Commands

### Build Command

```bash
sagara build
```

Builds CSS from utilities with colored output and detailed statistics:

```
SagaraUI CLI - Build Command
========================================
🚀 Starting SagaraUI build...
⚙️ Loading configuration...
✓ Using default configuration
📁 Scanning files...
✓ Scanned 46 files
✓ Found 27 utilities
🔍 Parsing utilities...
✓ Valid utilities: 23
🎨 Generating CSS...
✓ Generated CSS for 23 utilities
💾 Writing CSS file...
✓ Build completed successfully!

📊 Build Statistics:
  ✓ Scanned 46 files
  ✓ Found 27 utilities
  ✓ Generated 23 valid utilities

🎉 Success! Your SagaraUI styles are ready to use.
```

### Other Commands

```bash
sagara version            # Show version
sagara help               # Show help message
```

## 🤖 AI Integration

SagaraUI provides comprehensive machine-readable token exports:

```typescript
import { generateTokenExports, exportTokensAsJSON } from 'sagaraui'

// Get structured token data
const tokens = generateTokenExports()

// Export as JSON for AI systems
const jsonTokens = exportTokensAsJSON()

// Access utility categories
import { getUtilityCategories, getRecipeCategories } from 'sagaraui'
const categories = getUtilityCategories() // ['display', 'flex', 'spacing', ...]
const recipeCategories = getRecipeCategories() // ['layout', 'interactive', ...]
```

## 🛠️ Development

### Prerequisites

- Node.js 18+
- pnpm (recommended)

### Setup

```bash
# Clone the repository
git clone https://github.com/sagaraui/sagaraui.git
cd sagaraui

# Install dependencies
pnpm install

# Build all packages
pnpm build

# Start development
pnpm dev
```

### Project Structure

```
sagaraui/
├── packages/
│   ├── core/
│   ├── cli/
│   ├── preset-default/
│   └── types/
├── apps/
│   └── playground/
├── docs/
│   └── documentation/
├── examples/
│   └── example-projects/
└── package.json
```

### Scripts

```bash
pnpm build      # Build all packages
pnpm dev        # Start development server
pnpm test       # Run tests
pnpm lint       # Run linting
pnpm clean      # Clean build outputs
```

## 📚 API Reference

### Configuration API

```typescript
interface SagaraUIConfig {
  theme?: {
    colors?: Record<string, string>
    spacing?: Record<string, string>
    radius?: Record<string, string>
    breakpoints?: Record<string, string>
  }
  content?: string[]
  presets?: string[]
}
```

### Programmatic API

```typescript
import { 
  build, 
  scanUtilities, 
  parseUtilities, 
  generateCSS,
  loadConfig,
  generateTokenExports
} from 'sagaraui'

// Build with options
const result = await build({
  scanner: { include: ['.tsx', '.jsx'] },
  generator: { minify: true }
})

// Load configuration
const config = await loadConfig()

// Generate token exports
const tokens = generateTokenExports(config.theme)
```

## 🎯 Roadmap

### Phase 1: Foundation ✅ COMPLETE
- [x] Monorepo setup with pnpm workspaces
- [x] TypeScript configuration and build system
- [x] Core engine (scanner, parser, generator, output)
- [x] CLI foundation with colored output
- [x] Playground app with modern landing page

### Phase 2: Core Engine ✅ COMPLETE
- [x] Variant engine (responsive, hover, dark mode)
- [x] Configuration system (sagara.config.ts)
- [x] Theme token system (colors, spacing, radius)
- [x] Color utilities (bg-, text-, border-)
- [x] Recipe system for semantic components
- [x] Machine-readable token exports

### Phase 3: Enhanced Features ✅ COMPLETE
- [x] JIT (Just-In-Time) compilation
- [x] CSS-in-JS runtime support
- [x] Advanced variant combinations
- [x] Plugin system
- [x] Performance optimizations

### Phase 4: Ecosystem
- [ ] Official presets and themes
- [ ] VS Code extension
- [ ] Integration with popular frameworks
- [ ] Advanced AI tooling
- [ ] Component library

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Workflow

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

### Areas for Contribution

- 🎨 New utility classes
- 🤖 AI integration improvements
- 📚 Documentation enhancements
- 🐛 Bug fixes and performance
- 🔧 Plugin development

## 📄 License

MIT © [SagaraUI Team](https://github.com/sagaraui)

## 🙏 Acknowledgments

- Inspired by Tailwind CSS and other utility-first frameworks
- Built with modern web development tools and best practices
- Community-driven development and feedback
- Powered by TypeScript, pnpm, and Turbo

---

<div align="center">

**[⭐ Star us on GitHub](https://github.com/sagaraui/sagaraui)** • **[📖 View Live Demo](https://sagaraui.dev)** • **[🐛 Report issues](https://github.com/sagaraui/sagaraui/issues)**

Made with ❤️ by the SagaraUI team

</div>
