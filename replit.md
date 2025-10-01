# Portfolio Website - Conslate A. Koyo

## Overview

A modern, professional portfolio website for Conslate A. Koyo, a Software Engineer and Product Manager. The application showcases professional experience, technical skills, projects, certifications, and educational background. Built as a single-page application with smooth scrolling navigation and responsive design, the site emphasizes clean aesthetics and user experience.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build Tools**
- React with TypeScript for type-safe component development
- Vite as the build tool and development server for fast hot module replacement
- Wouter for lightweight client-side routing
- Single-page application (SPA) architecture with section-based navigation

**UI Component System**
- Radix UI primitives for accessible, unstyled components
- shadcn/ui design system with "new-york" style variant
- Tailwind CSS for utility-first styling with custom design tokens
- CSS variables for theming (light/dark mode support)
- Custom gradient backgrounds and card hover effects

**State Management**
- TanStack Query (React Query) for server state management
- Custom hooks for mobile responsiveness and toast notifications
- React Context for global state where needed

**Design Patterns**
- Component composition with Radix UI's Slot pattern
- Intersection Observer API for scroll-based section tracking
- Smooth scroll behavior for navigation
- Mobile-first responsive design with breakpoints at 768px

### Backend Architecture

**Server Framework**
- Express.js with TypeScript
- Custom middleware for request logging and JSON parsing
- Modular route registration system
- HTTP server creation with potential for WebSocket upgrades

**Development Environment**
- Vite integration for development with HMR
- Static file serving in production
- Replit-specific plugins for development (cartographer, dev banner, runtime error overlay)

**Storage Layer**
- In-memory storage implementation (MemStorage class)
- Interface-based design (IStorage) allowing for easy database integration
- User management with CRUD operations
- UUID-based primary keys

### Database & Schema

**ORM & Migrations**
- Drizzle ORM for type-safe database operations
- PostgreSQL as the target database (configured via DATABASE_URL)
- Drizzle Kit for schema migrations
- Schema definitions with Zod for runtime validation

**Data Models**
- Users table with username/password authentication
- UUID primary keys with PostgreSQL's gen_random_uuid()
- Type inference from Drizzle schema for TypeScript types

**Current State**
- Schema defined but database operations use in-memory storage
- Ready for PostgreSQL integration when DATABASE_URL is provided

### Path Aliases & Module Resolution

**TypeScript Configuration**
- `@/*` maps to `client/src/*` for frontend code
- `@shared/*` maps to `shared/*` for shared types/schemas
- `@assets/*` maps to `attached_assets/*` for static assets
- ESM module resolution with bundler mode

### Build & Deployment

**Build Process**
- Client: Vite builds to `dist/public`
- Server: esbuild bundles to `dist/index.js` with external packages
- TypeScript compilation check via `tsc --noEmit`
- Separate development and production configurations

**Scripts**
- `dev`: Development server with tsx and NODE_ENV=development
- `build`: Production build for both client and server
- `start`: Production server execution
- `db:push`: Push schema changes to database

## External Dependencies

### UI & Component Libraries
- **Radix UI**: Comprehensive set of accessible, unstyled UI primitives (accordion, dialog, dropdown, popover, etc.)
- **shadcn/ui**: Pre-built component library built on Radix UI
- **Lucide React**: Icon library for consistent iconography
- **cmdk**: Command palette component
- **Embla Carousel**: Carousel/slider functionality

### Styling & Design
- **Tailwind CSS**: Utility-first CSS framework
- **class-variance-authority**: Utility for managing component variants
- **clsx & tailwind-merge**: Class name utilities for conditional styling

### Database & ORM
- **Drizzle ORM**: Type-safe ORM with PostgreSQL support
- **@neondatabase/serverless**: Serverless PostgreSQL driver for Neon
- **drizzle-zod**: Zod schema generation from Drizzle schemas

### State Management & Data Fetching
- **@tanstack/react-query**: Async state management and data fetching
- **React Hook Form**: Form state management
- **@hookform/resolvers**: Validation resolvers for React Hook Form
- **Zod**: Schema validation library

### Development Tools
- **Vite**: Build tool and dev server
- **tsx**: TypeScript execution for Node.js
- **esbuild**: Fast JavaScript bundler
- **@replit/vite-plugin-***: Replit-specific development plugins

### Date & Time
- **date-fns**: Modern date utility library

### Session Management
- **connect-pg-simple**: PostgreSQL session store for Express (configured but not actively used)

### Current Integration Status
- Frontend fully integrated with component library
- Backend prepared for database integration
- Session management configured but not implemented
- Authentication schema defined but not connected to routes