# BLADE & CROWN - Premium Barber Shop

A modern, trendy demo website for a premium barber shop featuring a sleek dark aesthetic with gold accents.

**[View Live Site](https://blade-crown.replit.app)**

---

## Features

### Customer-Facing
- **Services Menu** - Browse haircuts, beard grooming, and styling services with pricing
- **Team Profiles** - Meet the expert barbers with photos and specialties
- **Image Gallery** - Showcase of signature cuts and shop atmosphere
- **Online Booking** - Easy appointment scheduling with date/time selection
- **Contact Form** - Direct messaging for inquiries
- **Business Hours & Location** - Find us easily with complete contact info

### Additional Pages
- About Us
- FAQ
- Gift Cards
- Cancellation Policy
- Privacy Policy
- Terms of Service

### Technical Features
- **Progressive Web App (PWA)** - Install on mobile devices, works offline
- **Responsive Design** - Looks great on desktop, tablet, and mobile
- **Safe Area Support** - Optimized for devices with notches (iPhone, etc.)
- **Smooth Animations** - Polished micro-interactions with Framer Motion
- **Dark Theme** - Modern dark aesthetic with gold (#c9923c) accents

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18, TypeScript, Tailwind CSS |
| Backend | Express.js 5, Node.js |
| Database | PostgreSQL with Drizzle ORM |
| UI Components | shadcn/ui, Radix UI |
| Animations | Framer Motion |
| Forms | React Hook Form + Zod validation |
| Routing | Wouter |
| State Management | TanStack React Query |

---

## Project Structure

```
├── client/                 # Frontend React app
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── hooks/          # Custom React hooks
│   │   └── lib/            # Utilities
│   └── public/             # Static assets, PWA files
├── server/                 # Express backend
│   ├── routes.ts           # API endpoints
│   ├── storage.ts          # Database operations
│   └── seed.ts             # Initial data seeding
└── shared/                 # Shared types and schemas
    └── schema.ts           # Drizzle database schema
```

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/services` | Fetch all services |
| GET | `/api/team` | Fetch all team members |
| POST | `/api/bookings` | Create a new booking |
| POST | `/api/contact` | Submit a contact message |

---

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up the database**
   ```bash
   npm run db:push
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5000`

---

## Environment Variables

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string |
| `SESSION_SECRET` | Session encryption key |

---

## License

This is a demo project for showcase purposes.

---

Built with Replit
