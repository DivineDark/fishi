# Overview

This is a 3D idle RPG game built with React Three Fiber and Express.js. The application features a full-stack architecture with a React frontend using Three.js for 3D rendering, an Express backend for API services, and PostgreSQL database integration via Drizzle ORM. The game includes an isometric camera that smoothly follows the hero character as they automatically move forward through a parallax-scrolling environment. Players interact only through clicking UI elements, with automatic progression generating experience and gold over time. The UI features progress tracking with stats bars and navigation panels for typical idle RPG mechanics.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for build tooling
- **3D Engine**: React Three Fiber (@react-three/fiber) with Three.js for 3D scene management
- **3D Utilities**: React Three Drei (@react-three/drei) for common 3D components and helpers
- **UI Components**: Radix UI primitives with custom styling via Tailwind CSS
- **State Management**: Zustand for client-side state management with multiple stores (game state, audio state)
- **Styling**: Tailwind CSS with custom design system using CSS variables and shadcn/ui components
- **Input Handling**: Keyboard controls system for character movement (WASD/Arrow keys)

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Development**: tsx for TypeScript execution in development
- **Build System**: esbuild for server bundling, Vite for client bundling
- **Storage Interface**: Abstracted storage layer with in-memory implementation (MemStorage class)

## Database and ORM
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Database**: PostgreSQL (configured but can be provisioned later)
- **Connection**: Neon Database serverless adapter (@neondatabase/serverless)
- **Migrations**: Drizzle Kit for schema management and migrations
- **Schema**: Shared TypeScript schema definitions with Zod validation

## Game Architecture
- **Scene Management**: Modular 3D scene components (Ground, HeroCharacter, Camera, BackgroundElements)
- **Game Loop**: React Three Fiber's useFrame for animation and game logic
- **Idle Mechanics**: Automatic character movement with parallax scrolling environment
- **Progression System**: IdleProgression component for automatic experience and gold generation
- **Camera System**: Smooth-following isometric camera that tracks the hero's movement
- **UI Layout**: Overlay UI system with progress bars, stats display, and navigation panels
- **Background Elements**: Randomly positioned trees and rocks that create parallax movement effect

## Authentication and Session Management
- **Session Storage**: connect-pg-simple for PostgreSQL session storage
- **User Management**: Basic user schema with username/password fields
- **Validation**: Zod schemas for request validation

# External Dependencies

## Core Framework Dependencies
- **@react-three/fiber**: React renderer for Three.js
- **@react-three/drei**: Useful helpers and abstractions for React Three Fiber
- **@react-three/postprocessing**: Post-processing effects for enhanced visuals
- **three**: 3D graphics library (peer dependency)

## UI and Styling
- **@radix-ui/***: Comprehensive set of unstyled, accessible UI primitives
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Utility for creating variants with Tailwind
- **clsx**: Conditional className utility
- **lucide-react**: Icon library

## State and Data Management
- **zustand**: Lightweight state management
- **@tanstack/react-query**: Server state management and caching
- **drizzle-orm**: TypeScript ORM for SQL databases
- **drizzle-zod**: Zod integration for Drizzle schemas

## Database and Backend
- **@neondatabase/serverless**: Serverless PostgreSQL adapter
- **express**: Web framework for Node.js
- **connect-pg-simple**: PostgreSQL session store for Express
- **nanoid**: URL-friendly unique ID generator

## Development Tools
- **vite**: Fast build tool and development server
- **typescript**: TypeScript compiler and language support
- **tsx**: TypeScript execution environment for Node.js
- **esbuild**: Fast JavaScript bundler for server builds
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay
- **vite-plugin-glsl**: GLSL shader support for custom graphics