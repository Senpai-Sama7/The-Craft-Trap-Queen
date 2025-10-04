# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

"Craft Trap Queen" - A Next.js 15 e-commerce application for high-end urban apparel and accessories. Built with TypeScript, Tailwind CSS, shadcn/ui components, and Firebase Genkit for AI-powered features.

## Development Commands

### Running the Application
- `npm run dev` - Start Next.js development server with Turbopack on port 9002
- `npm run build` - Production build (sets NODE_ENV=production)
- `npm start` - Start production server
- `npm run typecheck` - Run TypeScript type checking without emitting files
- `npm run lint` - Run ESLint

### AI/Genkit Development
- `npm run genkit:dev` - Start Genkit development server (runs src/ai/dev.ts)
- `npm run genkit:watch` - Start Genkit with file watching enabled

## Architecture

### Next.js App Router Structure
The project uses Next.js 15 App Router with the following structure:
- `src/app/` - App Router pages and layouts
  - `page.tsx` - Home page (HeroSection, ProductShowcase, NewsletterSignup)
  - `layout.tsx` - Root layout with CartProvider, Header, Footer
  - `products/[slug]/` - Dynamic product detail pages
  - `admin-craft-trap/` - Admin dashboard route

### Core Data Layer
- `src/lib/products.ts` - Central product data store with type definitions
  - `Product` type: includes id, name, slug, category, price, description, imageId, customizationOptions
  - `products[]` - Array of all products
  - Categories: Apparel, Drinkware, Accessories, Sporting Gear, Office
- `src/lib/placeholder-images.ts` - Image URL mappings
- `src/lib/utils.ts` - Utility functions (cn for className merging)

### State Management
- **Cart**: Global state managed via React Context (`CartProvider`)
  - Defined in `src/hooks/use-cart.tsx` (logic) and `src/components/cart-provider.tsx` (client wrapper)
  - Persists to localStorage under key `craft-trap-queen-cart`
  - Access via `useCart()` hook
  - Cart items include product data + quantity + customization options (text, color)

### AI Features (Firebase Genkit)
- `src/ai/genkit.ts` - Genkit configuration (uses Google AI plugin, Gemini 2.5 Flash model)
- `src/ai/dev.ts` - Development entry point that imports all flows
- `src/ai/flows/` - AI flow definitions:
  - `ai-image-hero-section.ts` - Generates cyberpunk hero images (Imagen 4.0)
  - `ai-generate-product-descriptions.ts` - Product description generation
  - `generate-product-images.ts` - Product image generation

All AI flows use 'use server' directive and are structured with:
- Input/Output schemas (Zod)
- `ai.definePrompt()` for prompts
- `ai.defineFlow()` for flow logic

### Component Organization
- `src/components/home/` - Home page sections (hero, product showcase, newsletter)
- `src/components/product/` - Product-specific components (customizer)
- `src/components/admin/` - Admin dashboard, login, analytics, product manager
- `src/components/layout/` - Header, Footer
- `src/components/ui/` - shadcn/ui components (buttons, dialogs, forms, etc.)

### Styling
- Tailwind CSS with custom theme in `tailwind.config.ts`
- Dark mode enabled via class strategy
- Custom fonts: Montserrat (headlines), Lato (body)
- Global styles in `src/app/globals.css`
- HSL-based color system with CSS variables
- Custom animations: scan, blink, accordion transitions
- Uses `cn()` utility from `@/lib/utils` for conditional classes

### TypeScript Configuration
- Path aliases configured via `@/*` → `./src/*`
- Strict mode enabled
- Target: ES2017
- Components configured via `components.json` for shadcn/ui

### Build Configuration
- `next.config.ts` - TypeScript and ESLint errors ignored during builds
- Remote image patterns allowed: placehold.co, images.unsplash.com, picsum.photos
- Development server runs on port 9002 with Turbopack

## Key Patterns

### Product Customization
Products have `customizationOptions` with boolean flags for `text` and `colors`. When adding to cart, customization data is passed separately and used to differentiate cart items (same product with different customization = separate line items).

### Client/Server Boundaries
- AI flows are server actions ('use server')
- Cart logic in `use-cart.tsx` is client-side (uses React Context, localStorage)
- `cart-provider.tsx` wraps the client context provider with "use client" directive

### Firebase/Google AI Integration
Requires environment variables for Google AI API access (loaded via dotenv in AI dev server).
