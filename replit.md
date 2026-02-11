# Robstown House of Prayer - Fundraising Website

## Overview

This is a React-based fundraising website for the Robstown House of Prayer, designed to support their mission of transforming a historic sanctuary into a beacon of hope for worship, community outreach, and cultural preservation. The application uses a modern full-stack architecture with React on the frontend and Express on the backend, with PostgreSQL as the database.

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes

**August 2, 2025 - Professional Tax Receipt System & PDF Download**
- COMPLETED: Professional 501(c)(3) tax receipt with IRS-compliant language
- COMPLETED: PDF download functionality using jsPDF and html2canvas libraries
- COMPLETED: Receipt includes EIN, organization details, and proper legal disclaimers
- COMPLETED: Community Voices opt-in feature during donation process
- COMPLETED: Database schema updated to track Community Voices participation
- COMPLETED: Professional receipt formatting optimized for tax records
- COMPLETED: Automatic file naming: RHOP_Donation_Receipt_ID_Date.pdf
- COMPLETED: Error handling with fallback to print functionality
- VERIFIED: Complete donation flow with receipt generation and PDF download

**January 27, 2025 - Live Stripe Integration & Database Reset**
- COMPLETED: Live Stripe API keys integrated for real payment processing
- COMPLETED: Fixed Stripe Elements integration issues (clientSecret mutation errors)
- COMPLETED: $10 Foundation Support donation option added to frontend modal
- COMPLETED: Reset donation database to accurate numbers reflecting only real donations
- COMPLETED: Real contact information integrated (Phone: 361-326-7726, Email: robstownhop@gmail.com)
- COMPLETED: Social media accounts connected with working links:
  - Facebook: https://www.facebook.com/RobstownHOP
  - Instagram: https://www.instagram.com/robst_own  
  - Twitter/X: https://x.com/RobstownH93374
- COMPLETED: Centralized contact information system in contactInfo.ts for easy updates
- COMPLETED: All navigation and footer links now functional
- COMPLETED: Contact setup guide created for future reference
- VERIFIED: Full donation flow working with live money processing

**January 19, 2025 - Final Flow Implementation with Correct Donation Tiers**
- COMPLETED: Simplified donation flow to exactly 3 steps (amount, info, confirmation)
- COMPLETED: Volunteer signup flow with 3 steps (basic info, skills, social sharing)
- FIXED: Corrected donation tiers to match user requirements:
  - $10 - Foundation Support (NEW)
  - $100 - Name a Seat
  - $1,000 - Name a Pew 
  - $10,000 - Official Partnership
- COMPLETED: Removed custom donation amount option completely
- COMPLETED: Added volunteer signup with database integration
- COMPLETED: Updated both home page and donate page for consistency
- COMPLETED: Added volunteer button to hero section
- COMPLETED: Database schema updated with volunteers table
- COMPLETED: API endpoints for volunteer registration and stats
- REMOVED: Old 5-step donation flow replaced with simplified 3-step version

**January 16, 2025 - Database Integration**
- Integrated PostgreSQL database with Drizzle ORM for data persistence
- Added database tables for prayer requests, donations, and contact messages
- Updated all forms to save data to database with proper validation
- Added real-time donation statistics that update fundraising progress
- Implemented proper error handling for all database operations
- Enhanced mobile-first design with floating action buttons and animations

**December 16, 2024 - Integrated Authentic Building Photos**
- Added actual photos of the historic First Methodist Church building
- Updated hero section with real church exterior
- Replaced placeholder gallery images with authentic interior and exterior photos
- Fixed CSS import order to resolve build warnings
- Enhanced visual authenticity of the fundraising website

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **UI Library**: Shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query for server state management
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Runtime**: Node.js with ES modules
- **API Design**: RESTful API structure with `/api` prefix
- **Development**: Hot reloading with Vite middleware integration
- **Error Handling**: Centralized error handling middleware

### Database Architecture
- **Database**: PostgreSQL with Neon serverless hosting
- **ORM**: Drizzle ORM for type-safe database operations
- **Schema**: Modular schema definition in `shared/schema.ts`
- **Migrations**: Drizzle Kit for database migrations

## Key Components

### Pages
- **Home**: Hero section with fundraising progress, mission highlights, and prayer request form
- **About**: Project timeline and stewardship information
- **Mission**: Detailed mission pillars with accordion-style presentation
- **Donate**: Donation tiers, fundraising progress, and donation modal
- **Contact**: Contact form and location information

### Shared Components
- **Navigation**: Responsive navbar with scroll effects
- **Footer**: Site-wide footer with links and social media
- **DonationModal**: Reusable donation processing modal
- **FundraisingChart**: Chart.js integration for progress visualization
- **Gallery**: Image gallery with lightbox functionality
- **PrayerPrompt**: Dynamic prayer prompts with rotation

### UI Components
- Complete Shadcn/ui component library including:
  - Form components (Input, Textarea, Select, Checkbox)
  - Layout components (Card, Dialog, Sheet, Accordion)
  - Navigation components (Tabs, Breadcrumb)
  - Feedback components (Toast, Progress, Alert)

## Data Flow

### Client-Server Communication
- **Query Management**: TanStack Query handles API calls with caching and error handling
- **Form Handling**: React Hook Form with Zod validation for type safety
- **Toast Notifications**: Centralized notification system for user feedback

### State Management
- **Local State**: React hooks for component-level state
- **Server State**: TanStack Query for API data caching
- **Form State**: React Hook Form for form validation and submission

### Data Persistence
- **Memory Storage**: Current implementation uses in-memory storage for development
- **PostgreSQL**: Production-ready database setup with Drizzle ORM
- **Session Management**: Express sessions with PostgreSQL store

## External Dependencies

### Core Libraries
- **React Ecosystem**: React, React DOM, React Hook Form
- **UI Framework**: Radix UI primitives, Tailwind CSS
- **Database**: Drizzle ORM, Neon PostgreSQL driver
- **Charts**: Chart.js for fundraising visualization
- **Icons**: Font Awesome for iconography

### Development Tools
- **Build Tools**: Vite, esbuild for production builds
- **Type Checking**: TypeScript with strict configuration
- **Code Quality**: ESLint, Prettier (implied by project structure)
- **Development**: tsx for TypeScript execution, nodemon equivalent

### Styling and Theming
- **Design System**: Custom CSS variables for consistent theming
- **Typography**: Google Fonts (Lora for headings, Open Sans for body)
- **Color Scheme**: Blue and gold theme reflecting the church's branding
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints

## Deployment Strategy

### Build Process
- **Frontend**: Vite builds React app to `dist/public`
- **Backend**: esbuild bundles server code to `dist/index.js`
- **Assets**: Static assets served from build directory

### Environment Configuration
- **Development**: Hot reloading with Vite middleware
- **Production**: Static file serving with Express
- **Database**: Environment-based connection strings

### Hosting Considerations
- **Replit Integration**: Configured for Replit hosting environment
- **Database**: Neon PostgreSQL for serverless database hosting
- **Static Assets**: Served through Express in production

### Performance Optimizations
- **Code Splitting**: Vite handles automatic code splitting
- **Asset Optimization**: Image optimization and lazy loading
- **Caching**: TanStack Query provides client-side caching
- **Bundle Size**: Tree shaking and minimization in production builds

## Security Considerations

### Data Protection
- **Environment Variables**: Sensitive data stored in environment variables
- **Input Validation**: Zod schemas for type-safe validation
- **HTTPS**: SSL/TLS encryption for production deployment

### Authentication (Future)
- **User Management**: Schema prepared for user authentication
- **Session Handling**: Express sessions with secure configuration
- **Authorization**: Role-based access control structure in place

The application follows modern web development best practices with a focus on type safety, performance, and maintainability. The architecture supports both the current fundraising needs and future expansion into a full community platform.