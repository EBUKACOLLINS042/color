# ColorCraft - Full Stack Color Tool Application

## Overview

ColorCraft is a comprehensive color tool website built with React frontend and Express.js backend. The application provides professional color tools for designers and developers, including palette creation, color extraction from images, format conversion, accessibility checking, and educational resources about color theory.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side routing
- **Styling**: Tailwind CSS with custom design system using CSS variables
- **UI Components**: Radix UI primitives with custom shadcn/ui components
- **State Management**: TanStack Query for server state management
- **Build Tool**: Vite for development and build process

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **File Upload**: Multer for handling image uploads
- **Storage**: Abstract storage interface with PostgreSQL database implementation (DatabaseStorage)
- **Validation**: Zod schemas for request/response validation
- **Error Handling**: Centralized error handling middleware

### Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM
- **Connection**: Neon Database serverless driver
- **Schema**: Defined in shared/schema.ts with tables for users, palettes, blog posts, and color of the day
- **Migrations**: Drizzle Kit for database migrations

## Key Components

### Core Features
1. **Palette Management**: Create, explore, and manage color palettes with categorization
2. **Image Color Extraction**: Upload images and extract dominant colors or pick specific pixels
3. **Color Tools**: Format conversion (HEX, RGB, HSL, CMYK), contrast checking, harmony generation
4. **Mood-based Generation**: Generate palettes based on emotions and moods
5. **Educational Content**: Color theory learning resources and blog system
6. **Color of the Day**: Daily featured color with description and usage tips

### Frontend Components
- **Layout**: Header with navigation, responsive design with mobile menu
- **Color Components**: ColorSwatch, PaletteCard for reusable color display
- **Tool Components**: ColorConverter, ContrastChecker for specific utilities
- **Pages**: Home, ExplorePalettes, CreatePalette, PickFromImage, ColorTools, MoodGenerator, LearnColors, Blog, About

### Backend Components
- **Routes**: RESTful API endpoints for palettes, blog posts, color extraction
- **Storage Layer**: Abstract interface with methods for CRUD operations
- **Schema Validation**: Zod schemas for type-safe data validation

## Data Flow

1. **Client Requests**: React components make API calls using TanStack Query
2. **API Layer**: Express routes handle requests, validate data with Zod schemas
3. **Storage Layer**: Abstract storage interface allows for different implementations
4. **Database**: Drizzle ORM manages PostgreSQL database operations
5. **Response**: Data flows back through the same path with proper error handling

## External Dependencies

### Frontend Dependencies
- **UI Framework**: React, React DOM
- **Routing**: Wouter
- **State Management**: TanStack React Query
- **Styling**: Tailwind CSS, Radix UI components
- **Utilities**: date-fns, clsx, class-variance-authority

### Backend Dependencies
- **Server**: Express.js
- **Database**: Drizzle ORM, @neondatabase/serverless
- **File Handling**: Multer
- **Validation**: Zod
- **Session Management**: connect-pg-simple

### Development Dependencies
- **Build Tools**: Vite, ESBuild
- **TypeScript**: Full TypeScript support across the stack
- **Development**: TSX for running TypeScript files

## Deployment Strategy

### Build Process
1. **Frontend Build**: Vite builds React application to `dist/public`
2. **Backend Build**: ESBuild bundles server code to `dist/index.js`
3. **Database**: Drizzle migrations run with `db:push` command

### Environment Configuration
- **Development**: Uses Vite dev server with hot module replacement
- **Production**: Static files served by Express, single Node.js process
- **Database**: Requires `DATABASE_URL` environment variable for PostgreSQL connection

### File Structure
- **Monorepo Setup**: Client, server, and shared code in separate directories
- **Shared Schema**: Common TypeScript types and Zod schemas in `/shared`
- **Asset Handling**: Static assets in `/attached_assets`
- **Path Aliases**: Configured for clean imports (`@/`, `@shared/`)

The application follows a clean architecture pattern with clear separation between frontend, backend, and shared concerns, making it maintainable and scalable for a comprehensive color tool platform.