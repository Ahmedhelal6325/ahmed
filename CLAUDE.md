# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React-based e-commerce store built with Vite, TypeScript, and shadcn-ui. The project is integrated with Lovable.dev for collaborative development. Changes pushed to this repository are automatically reflected in Lovable, and changes made in Lovable are automatically committed back to this repository.

**Tech Stack:**
- Vite (build tool with SWC for fast compilation)
- React 18 with TypeScript
- React Router for routing
- TanStack Query for data fetching and caching
- shadcn-ui component library (Radix UI primitives + Tailwind CSS)
- Tailwind CSS for styling
- React Hook Form + Zod for form validation

## Development Commands

```bash
# Install dependencies
npm i

# Start development server (runs on port 8080)
npm run dev

# Build for production
npm build

# Build for development (includes dev tooling)
npm run build:dev

# Preview production build
npm run preview

# Run linter
npm lint
```

The dev server runs on port 8080 and listens on all interfaces (::).

## Project Architecture

### Directory Structure

```
src/
├── components/          # React components
│   ├── ui/             # shadcn-ui components (49 components)
│   ├── Navbar.tsx      # Navigation bar
│   ├── Hero.tsx        # Hero section
│   ├── Footer.tsx      # Footer section
│   ├── FeaturedProducts.tsx  # Product listing
│   └── ProductCard.tsx # Individual product card
├── pages/              # Route pages
│   ├── Index.tsx       # Home page
│   └── NotFound.tsx    # 404 page
├── hooks/              # Custom React hooks
│   ├── use-toast.ts    # Toast notification hook
│   └── use-mobile.tsx  # Mobile detection hook
├── lib/                # Utility functions
│   └── utils.ts        # cn() utility for className merging
├── App.tsx             # Root application component
├── main.tsx            # Application entry point
└── index.css           # Global styles and Tailwind directives
```

### Application Setup

The application is configured in `App.tsx` with several key providers:
1. **QueryClientProvider** - TanStack Query for server state management
2. **TooltipProvider** - Global tooltip context
3. **Toaster/Sonner** - Toast notification systems
4. **BrowserRouter** - React Router for navigation

All routes should be added ABOVE the catch-all "*" route in `App.tsx:19`.

### Import Aliasing

The project uses `@/` as an alias for the `src/` directory:
```typescript
import { cn } from "@/lib/utils"
import Navbar from "@/components/Navbar"
```

This is configured in both `tsconfig.json` and `vite.config.ts`.

### Component System

The UI is built using shadcn-ui components located in `src/components/ui/`. These are pre-built, accessible components based on Radix UI primitives with Tailwind styling. When adding new shadcn components, they should be placed in this directory.

### Styling Approach

- **Tailwind CSS** is the primary styling method
- **CSS variables** for theming (defined in `index.css`)
- **Dark mode** support via class-based strategy
- **Custom animations** defined in `tailwind.config.ts`:
  - `fade-in-up`: Fade in with upward movement
  - `slide-in`: Slide in from left
  - `accordion-down/up`: Accordion animations

Use the `cn()` utility from `@/lib/utils` to merge Tailwind classes conditionally:
```typescript
import { cn } from "@/lib/utils"
<div className={cn("base-classes", condition && "conditional-classes")} />
```

### TypeScript Configuration

The project uses relaxed TypeScript settings:
- `noImplicitAny: false`
- `noUnusedParameters: false`
- `noUnusedLocals: false`
- `strictNullChecks: false`

This is intentional for rapid prototyping. When adding new features, follow the existing relaxed type checking approach.

## Development Practices

### Adding New Routes

1. Create page component in `src/pages/`
2. Add route to `App.tsx` BEFORE the `path="*"` catch-all route
3. Ensure the route is registered within the `<Routes>` component

### Adding New Components

- UI primitives → `src/components/ui/`
- Feature components → `src/components/`
- Page components → `src/pages/`

### Working with Forms

The project uses React Hook Form with Zod for validation. Form components from shadcn-ui are available in `src/components/ui/form.tsx`.

### Data Fetching

Use TanStack Query for all data fetching operations. The QueryClient is configured in `App.tsx` and available throughout the component tree.

### Toast Notifications

Two toast systems are available:
- Use the `useToast` hook from `@/hooks/use-toast`
- Sonner is also configured for toast notifications

## Lovable Integration

This project uses the `lovable-tagger` plugin in development mode to enable visual editing in Lovable. The plugin automatically tags components for the Lovable editor.

**Important:** When making commits, avoid including `[skip lovable]` in commit messages unless you specifically want to prevent Lovable from processing the changes.

## Build Output

- Production builds → `dist/`
- Development builds → `dist/` (with dev tooling)
- Preview server runs the production build for testing
