# Docker Vulnerability Scanner SaaS - Marketing Website

## Overview

This is a marketing website for SecureContainer, a Docker vulnerability scanning SaaS platform. The site showcases the product's features, displays interactive demo scan results, and provides pricing information. Built as a single-page application with a modern, professional design inspired by companies like Linear, Stripe, and GitHub.

The application serves as a conversion-focused landing page with sections for hero messaging, feature highlights, live demo data, social proof statistics, pricing tiers, and calls-to-action. It uses mock data to demonstrate the vulnerability scanning interface without requiring actual backend infrastructure.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework Stack**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast hot module replacement
- Wouter for lightweight client-side routing (currently single-page, extensible for future pages)

**UI Component System**
- shadcn/ui component library built on Radix UI primitives for accessible, headless components
- Tailwind CSS for utility-first styling with custom design tokens
- Design system follows "new-york" style variant with custom color palette and spacing scale
- Comprehensive component library including buttons, cards, tables, tabs, dialogs, and form elements

**State Management**
- TanStack Query (React Query) for server state management and data fetching
- Custom query client configured with specific retry and caching strategies
- No global client state management - relies on React hooks and context

**Styling Approach**
- Custom CSS variables for theming (light/dark mode support)
- Design tokens defined in index.css for colors, spacing, and semantic values
- Typography system using Inter font for UI and JetBrains Mono for code/technical content
- Responsive design with mobile-first breakpoints

### Backend Architecture

**Server Framework**
- Express.js server with TypeScript for API endpoints
- Minimal API surface with only two endpoints: `/api/demo-scan` and `/api/statistics`
- Mock data storage layer (no actual database) providing demo vulnerability scan results

**Data Layer**
- Storage abstraction interface (`IStorage`) for future database integration
- Currently implemented with in-memory mock data (hardcoded vulnerabilities and statistics)
- Drizzle ORM configured for PostgreSQL but not actively used (database setup prepared for future)
- Type-safe schema definitions shared between client and server via `shared/schema.ts`

**Development Setup**
- Custom Vite middleware for seamless frontend/backend integration during development
- Hot module replacement for React components
- Server-side rendering preparation (template in `vite.ts`)

### Design System

**Typography Hierarchy**
- Hero headlines: 5xl-8xl font sizes with bold weight and tight tracking
- Section headlines: 4xl-5xl bold
- Feature titles: 2xl-3xl semibold
- Body text: base-lg with relaxed leading
- Technical labels: small, monospace, uppercase with wide tracking

**Layout System**
- Container-based layout with max-width constraints (7xl for main sections, 6xl for content)
- Consistent vertical rhythm using py-20 to py-32 for sections
- Grid-based feature cards and statistics displays
- Responsive grid columns that adapt from 1-column mobile to 2-4 columns desktop

**Color System**
- Semantic color tokens for backgrounds, foregrounds, borders, and accents
- Severity-level colors for vulnerability badges (critical, high, medium, low)
- Theme-aware colors with CSS custom properties supporting light/dark modes
- Elevated states for hover/active interactions

### Page Structure

The home page consists of seven primary sections:

1. **Header** - Sticky navigation with logo, navigation links, theme toggle, and CTA button
2. **Hero Section** - Split layout with messaging on left, terminal/dashboard visual on right
3. **Features Section** - Grid of 6 feature cards highlighting product capabilities
4. **Demo Section** - Interactive tabbed interface showing mock vulnerability scan results with sortable table
5. **Statistics Section** - Social proof metrics and dashboard preview image
6. **Pricing Section** - Three-tier pricing cards (Starter, Professional, Enterprise)
7. **CTA Section** - Final conversion section with trial signup
8. **Footer** - Multi-column footer with links, newsletter signup, and social media

## External Dependencies

### UI Component Libraries
- **@radix-ui/* packages** - Headless UI primitives for accessibility (accordion, dialog, dropdown, popover, tabs, toast, tooltip, etc.)
- **shadcn/ui** - Pre-built component patterns using Radix UI and Tailwind CSS
- **lucide-react** - Icon library for consistent iconography
- **react-icons** - Additional icons (specifically SiDocker, SiGithub, SiGitlab, SiX, SiLinkedin)

### Data Fetching & State
- **@tanstack/react-query** - Asynchronous state management for API requests
- **wouter** - Minimal routing library (lightweight alternative to React Router)

### Forms & Validation
- **react-hook-form** - Form state management
- **@hookform/resolvers** - Validation resolver integration
- **zod** - Schema validation library
- **drizzle-zod** - Zod schema generation from Drizzle ORM schemas

### Database & ORM
- **drizzle-orm** - TypeScript ORM for PostgreSQL (configured but not actively used)
- **@neondatabase/serverless** - Serverless Postgres driver for Neon
- **drizzle-kit** - CLI tools for database migrations and schema management

### Styling & Theming
- **tailwindcss** - Utility-first CSS framework
- **class-variance-authority** - Variant-based styling API
- **clsx** & **tailwind-merge** - Utility for conditional class name merging

### Development Tools
- **vite** - Build tool and dev server
- **@vitejs/plugin-react** - React plugin for Vite
- **typescript** - Type checking and compilation
- **tsx** - TypeScript execution for Node.js

### Date Handling
- **date-fns** - Date utility library

### Additional Utilities
- **cmdk** - Command menu component (imported but not visibly used)
- **embla-carousel-react** - Carousel/slider component
- **nanoid** - Unique ID generation
- **vaul** - Drawer/bottom sheet component

### Replit-Specific Plugins
- **@replit/vite-plugin-runtime-error-modal** - Error overlay for development
- **@replit/vite-plugin-cartographer** - Development tooling
- **@replit/vite-plugin-dev-banner** - Development environment banner

### Asset Management
Static images stored in `attached_assets/generated_images/` directory referenced via Vite alias `@assets`.