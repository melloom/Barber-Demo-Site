# BLADE & CROWN - Premium Barber Shop Website

## Overview

This is a full-stack web application for a premium barber shop called "BLADE & CROWN". The application allows customers to view services, browse the team of barbers, book appointments, and contact the business. It features a modern, dark-themed design with smooth animations and a responsive layout.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state and data fetching
- **Styling**: Tailwind CSS with a custom dark theme using CSS variables
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Animations**: Framer Motion for smooth page transitions and micro-interactions
- **Forms**: React Hook Form with Zod validation

The frontend is a single-page application with sections for services, gallery, team, booking, and contact. Path aliases are configured (`@/` for client source, `@shared/` for shared code).

### Backend Architecture

- **Framework**: Express.js 5 with TypeScript
- **API Design**: RESTful endpoints under `/api/` prefix
- **Development Server**: Vite middleware for hot module replacement
- **Production**: Static file serving from built assets

Key API endpoints:
- `GET /api/services` - Fetch all services
- `GET /api/team` - Fetch all team members
- `POST /api/bookings` - Create a new booking
- `POST /api/contact` - Submit a contact message

### Data Storage

- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Location**: `shared/schema.ts` contains all table definitions
- **Migrations**: Drizzle Kit for schema management (`npm run db:push`)

Database tables:
- `users` - User authentication (username/password)
- `services` - Barber services with pricing and duration
- `team_members` - Barber profiles with specialties
- `bookings` - Customer appointment bookings
- `contact_messages` - Customer inquiries

### Shared Code

The `shared/` directory contains code used by both frontend and backend:
- Database schema definitions
- Zod validation schemas generated from Drizzle schemas
- TypeScript types for all entities

### Build System

- **Development**: `npm run dev` runs the Express server with Vite middleware
- **Production Build**: `npm run build` uses esbuild for server bundling and Vite for client bundling
- **Output**: Server bundle goes to `dist/index.cjs`, client assets to `dist/public/`

## External Dependencies

### Database
- PostgreSQL database (connection via `DATABASE_URL` environment variable)
- `pg` driver for Node.js PostgreSQL connections
- `connect-pg-simple` for session storage (available but not currently implemented)

### Third-Party UI Libraries
- Radix UI primitives for accessible component foundations
- Embla Carousel for image galleries
- React Day Picker for calendar/date selection
- Vaul for drawer components
- CMDK for command palette functionality

### Development Tools
- Replit-specific Vite plugins for error overlays and development banners
- TypeScript for type safety across the stack