# BLADE & CROWN - Premium Barber Shop

A sleek, modern demo website showcasing what a premium barber shop's online presence could look like. Built with a dark aesthetic and warm gold accents that give off those classic barbershop vibes.

**[View the Live Demo](https://blade-crown.replit.app)**

> **Note:** This is a demonstration website. Bookings, contact forms, and social media links are for showcase purposes only and don't connect to real services.

---

## What You'll Find

### For Customers
- **Service Menu** - Check out the full range of cuts, shaves, and styling options with transparent pricing
- **Meet the Team** - Get to know the barbers, their specialties, and years of experience
- **Gallery** - See the quality of work before you book
- **Book an Appointment** - Simple scheduling interface (demo only)
- **Get in Touch** - Contact form for questions and inquiries
- **Hours & Location** - All the info you need to plan your visit

### Extra Pages
- About Us - The story behind Blade & Crown
- FAQ - Common questions answered
- Gift Cards - Perfect for the well-groomed friend
- Cancellation Policy - Know before you book
- Privacy Policy & Terms - The legal stuff

---

## Cool Features

- **Works Like an App** - Install it on your phone and use it offline (PWA)
- **Looks Great Everywhere** - Responsive design from big screens to small phones
- **iPhone-Friendly** - Handles those tricky notches and rounded corners
- **Smooth Animations** - Subtle effects that make browsing feel premium
- **Dark Mode Done Right** - Easy on the eyes with that signature gold accent

---

## Built With

This project uses a modern web stack:

- **React** for the interactive frontend
- **Express.js** powering the backend API
- **PostgreSQL** storing all the data
- **Tailwind CSS** for styling
- **Framer Motion** for those smooth animations

---

## For Developers

### Project Layout

```
client/          Frontend React application
  src/
    components/  Reusable UI pieces
    pages/       Full page views
server/          Backend API
  routes.ts      API endpoints
  storage.ts     Database operations
shared/          Code shared between front and back
  schema.ts      Database models
```

### API Reference

| Action | Endpoint | What It Does |
|--------|----------|--------------|
| GET | `/api/services` | Get the service menu |
| GET | `/api/team` | Get team member profiles |
| POST | `/api/bookings` | Submit a booking request |
| POST | `/api/contact` | Send a message |

### Running Locally

```bash
npm install          # Install dependencies
npm run db:push      # Set up the database
npm run dev          # Start the dev server
```

Then open `http://localhost:5000` in your browser.

---

## Want to Use This?

Feel free to fork this project and customize it for your own barbershop or salon. Swap out the images, update the services, and you've got yourself a professional website.

---

Built with Replit
