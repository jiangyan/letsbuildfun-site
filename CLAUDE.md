# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build and Development Commands

```bash
npm run dev      # Start development server at http://localhost:3000
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Architecture

This is a Next.js 14 marketing site using the App Router with React Server Components enabled.

### Tech Stack
- **Framework**: Next.js 14.2.x with App Router
- **Styling**: Tailwind CSS with CSS variables for theming
- **UI Components**: shadcn/ui (new-york style) with Radix UI primitives
- **Icons**: Lucide React

### Project Structure
- `app/` - Next.js App Router pages and layouts
- `components/` - Page-level components (Header, Hero, Features, CTA, Footer)
- `components/ui/` - shadcn/ui components (Button, Card)
- `lib/utils.ts` - `cn()` utility for merging Tailwind classes
- `messages/` - next-intl translation bundles (including Privacy/Terms/Cookies in EN/JA/ZH)

### Path Aliases
- `@/*` maps to project root (configured in tsconfig.json)

### Styling Conventions
- Brand colors: `#1F3440` (dark teal), `#25BDB0` (accent teal)
- Theme colors defined as CSS variables in `app/globals.css`
- Use `cn()` from `@/lib/utils` for conditional class merging

### Adding shadcn/ui Components
Use: `npx shadcn@latest add <component-name>`

### Dev Tools
- **Playground** (`/en/playground`): Interactive dev tool with three tabs:
  - *Theme*: Select color themes to preview across the site (Ocean Teal, Midnight Violet, Ember Orange, Arctic Blue, Rose Gold, Forest Green). Changes persist in localStorage.
  - *Profile Image*: Drag to pan, scroll to zoom the circular profile photo crop
  - *Text Position*: Drag two text boxes to position inscribed text on the laptop lid photo (outputs CSS values)

### Theme System
- Theme colors are defined as CSS variables in `app/globals.css`
- ThemeProvider context manages theme state (`components/ThemeProvider.tsx`)
- Available themes: `ocean` (default), `violet`, `ember`, `arctic`, `rose`, `forest`
- Components use CSS variables like `var(--theme-accent)`, `var(--theme-primary-dark)`, etc.
