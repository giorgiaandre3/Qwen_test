# CareerPath India - Setup Instructions

## Overview
CareerPath India is a comprehensive career guidance platform for Indian students aspiring to enter the software industry.

## Prerequisites
- Node.js 18+ 
- npm or yarn
- PostgreSQL database (or use Supabase/Neon)

## Installation Steps

### 1. Install Dependencies
```bash
cd /workspace
npm install
```

### 2. Environment Variables
Create a `.env` file in the root directory:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/careerpath?schema=public"

# NextAuth
NEXTAUTH_SECRET="your-secret-key-here-generate-with-openssl-rand-base64-32"
NEXTAUTH_URL="http://localhost:3000"

# Redis (Optional for caching)
UPSTASH_REDIS_REST_URL="your-upstash-url"
UPSTASH_REDIS_REST_TOKEN="your-upstash-token"
```

### 3. Database Setup
```bash
# Generate Prisma Client
npm run db:generate

# Push schema to database
npm run db:push

# (Optional) Seed initial data
npm run db:seed
```

### 4. Run Development Server
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Project Structure

```
/workspace
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx          # Root layout with SEO
│   │   ├── page.tsx            # Landing page
│   │   ├── globals.css         # Global styles
│   │   ├── roadmaps/
│   │   │   ├── page.tsx        # Roadmaps listing
│   │   │   └── [slug]/
│   │   │       └── page.tsx    # Individual roadmap
│   │   ├── dashboard/          # User dashboard (protected)
│   │   ├── companies/          # Company directory
│   │   ├── resources/          # Learning resources
│   │   └── admin/              # Admin dashboard
│   ├── components/
│   │   └── ui/                 # Reusable UI components
│   ├── lib/
│   │   ├── prisma.ts           # Prisma client
│   │   └── utils.ts            # Utility functions
│   └── types/                  # TypeScript types
├── prisma/
│   └── schema.prisma           # Database schema
├── public/                     # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── next.config.mjs
└── PRODUCT_DOCUMENTATION.md    # Complete product docs
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:generate` - Generate Prisma Client
- `npm run db:push` - Push schema to database
- `npm run db:studio` - Open Prisma Studio
- `npm run db:seed` - Seed database with initial data

## Features Implemented

### ✅ Core Features
- Landing page with hero, features, and CTA sections
- Roadmaps listing page with filters
- Detailed roadmap view with phases, skills, resources, and projects
- Responsive design with Tailwind CSS
- SEO-optimized metadata
- Component library (Button, Card, Progress)

### 🚧 To Implement
- User authentication (NextAuth.js)
- Dashboard with personalized content
- Progress tracking system
- Admin CMS
- Company directory
- Interview preparation module
- Database integration
- Search functionality

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript
- **Styling**: Tailwind CSS, Shadcn/ui
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js
- **State Management**: Zustand, React Query
- **Deployment**: Vercel

## Database Schema

The application uses a comprehensive schema including:
- Users & Authentication
- Roles/Career Paths
- Phases & Skills
- Resources & Projects
- Companies
- User Progress
- Interviews

See `prisma/schema.prisma` for complete schema.

## SEO Strategy

- Server-side rendering for dynamic content
- Static generation for static pages
- Structured data (Schema.org)
- Optimized meta tags
- Clean URL structure
- XML sitemap
- Mobile-responsive design

## Next Steps

1. Set up database connection
2. Implement authentication
3. Create user dashboard
4. Add progress tracking
5. Build admin CMS
6. Populate content (roadmaps, resources, companies)
7. Add search functionality
8. Deploy to Vercel

## Support

For questions or issues, refer to `PRODUCT_DOCUMENTATION.md` for detailed specifications.
