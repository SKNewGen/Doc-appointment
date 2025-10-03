# Medical Appointment Booking Wizard

## Overview

This is a full-stack medical appointment booking application built as a multi-stage wizard interface. The application allows patients to book medical consultations by progressing through a guided 6-stage form that collects booking preferences, personal information, doctor selection, scheduling details, and provides confirmation.

The application uses a modern React frontend with shadcn/ui components and Tailwind CSS styling, backed by an Express.js server with PostgreSQL database storage via Drizzle ORM. The wizard follows Material Design-inspired principles with emphasis on clarity, accessibility, and trust - appropriate for healthcare applications.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript, using Vite as the build tool and development server.

**UI Component Library**: shadcn/ui (Radix UI primitives) configured in the "new-york" style with Tailwind CSS for styling. Components are fully customizable and use CSS variables for theming with light/dark mode support.

**Routing**: Wouter for lightweight client-side routing (single-page application with home and 404 pages).

**State Management**: Local component state using React hooks. The wizard maintains state for all 6 stages (booking type, appointment type, doctor selection, personal details, date/time selection, and confirmation) within the main `BookingWizard` component.

**Form Validation**: React Hook Form with Zod resolvers for type-safe form validation (libraries included but implementation uses controlled components).

**Data Fetching**: TanStack Query (React Query) for server state management with custom query client configuration that disables automatic refetching and sets infinite stale time.

**Design System**: Material Design-inspired approach with custom color palette focused on medical blue (HSL: 210 80% 48%) as primary color for trustworthiness. The design uses consistent spacing units (Tailwind's 2, 4, 6, 8, 12, 16, 24) and Inter font family.

### Backend Architecture

**Server Framework**: Express.js with TypeScript, running on Node.js.

**API Design**: RESTful JSON API with a single POST endpoint (`/api/appointments`) for creating appointments. The server uses middleware for JSON parsing, URL encoding, request logging, and error handling.

**Development Server**: Vite middleware integration for hot module replacement during development. In production, static files are served from the built distribution directory.

**ID Generation**: Custom appointment ID generator using the last 6 digits of the current timestamp for human-readable reference numbers.

### Data Storage

**Database**: PostgreSQL (configured for Neon serverless).

**ORM**: Drizzle ORM for type-safe database queries and schema management.

**Schema Design**: Single `appointments` table with the following structure:
- `id`: UUID primary key (auto-generated)
- `appointmentId`: Unique varchar for user-facing appointment reference
- `bookingType`: Varchar (e.g., "myself")
- `appointmentType`: Varchar (e.g., "initial" or "followup")
- `doctorId`: Varchar (doctor identifier)
- `doctorName`: Varchar (doctor's full name)
- `patientName`: Varchar
- `age`: Varchar
- `gender`: Varchar
- `whatsapp`: Varchar (10-digit phone number)
- `appointmentDate`: Timestamp
- `appointmentTime`: Varchar (time slot string)
- `reason`: Text (consultation reason)
- `createdAt`: Timestamp (auto-set on creation)

**Migration Management**: Drizzle Kit for schema migrations with PostgreSQL dialect.

**Storage Layer**: Abstraction interface (`IStorage`) with concrete implementation (`DbStorage`) that provides methods for creating and retrieving appointments. This allows for potential future storage backend changes.

### External Dependencies

**UI Components**: Extensive use of Radix UI primitives for accessible, unstyled components:
- Dialogs, popovers, tooltips
- Form controls (radio groups, checkboxes, selects)
- Navigation components (menus, accordions, tabs)
- Feedback components (toasts, progress indicators)

**Date Handling**: date-fns for date formatting and manipulation. React Day Picker for calendar UI component.

**Styling**: 
- Tailwind CSS for utility-first styling
- PostCSS with Autoprefixer for cross-browser compatibility
- class-variance-authority (CVA) for component variant management
- clsx and tailwind-merge for conditional class name composition

**Database Connection**: @neondatabase/serverless for PostgreSQL connection pooling optimized for serverless environments.

**Development Tools**: 
- Replit-specific Vite plugins for error overlays, cartographer, and dev banners
- TypeScript for type safety across client and server
- ESBuild for production server bundling

**Icons**: Lucide React for consistent iconography throughout the wizard stages.