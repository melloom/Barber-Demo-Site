import { db } from "./db";
import { services, teamMembers } from "@shared/schema";

const seedServices = [
  {
    name: "Classic Haircut",
    description: "A timeless cut tailored to your face shape. Includes consultation, shampoo, and styling.",
    price: 35,
    duration: 30,
    category: "haircuts",
  },
  {
    name: "Fade Cut",
    description: "Precision fade with clean lines and seamless blending. Perfect for a sharp, modern look.",
    price: 40,
    duration: 45,
    category: "haircuts",
  },
  {
    name: "Buzz Cut",
    description: "Low-maintenance all-over clipper cut. Quick, clean, and effortlessly stylish.",
    price: 25,
    duration: 20,
    category: "haircuts",
  },
  {
    name: "Signature Cut & Style",
    description: "Our premium cut with custom styling, hot towel treatment, and finishing products.",
    price: 55,
    duration: 60,
    category: "haircuts",
  },
  {
    name: "Beard Trim",
    description: "Shape and maintain your beard with precision trimming and detailing.",
    price: 20,
    duration: 20,
    category: "beard",
  },
  {
    name: "Hot Towel Shave",
    description: "Classic straight razor shave with hot towels, pre-shave oil, and aftershave balm.",
    price: 35,
    duration: 30,
    category: "beard",
  },
  {
    name: "Beard Sculpting",
    description: "Full beard shaping and conditioning treatment for the perfectly groomed look.",
    price: 45,
    duration: 45,
    category: "beard",
  },
  {
    name: "Hair Styling",
    description: "Professional styling for any occasion. Includes wash and product application.",
    price: 30,
    duration: 30,
    category: "styling",
  },
  {
    name: "Grey Blending",
    description: "Natural-looking grey coverage that gradually fades for a seamless result.",
    price: 45,
    duration: 45,
    category: "styling",
  },
];

const seedTeamMembers = [
  {
    name: "Marcus Williams",
    role: "Master Barber",
    bio: "With over 15 years of experience, Marcus is our lead barber specializing in precision fades and classic cuts. His attention to detail and expertise make him a client favorite.",
    image: "/images/barber-1.png",
    specialties: ["Precision Fades", "Classic Cuts", "Beard Design"],
  },
  {
    name: "James Rodriguez",
    role: "Senior Stylist",
    bio: "James brings 10 years of international experience and a passion for modern styling techniques. He's known for creating bold, trendsetting looks.",
    image: "/images/barber-2.png",
    specialties: ["Modern Styles", "Hot Towel Shave", "Hair Texturing"],
  },
  {
    name: "Sofia Chen",
    role: "Creative Stylist",
    bio: "Sofia combines artistic vision with technical skill to create unique, personalized styles. She specializes in creative cuts and color services.",
    image: "/images/barber-3.png",
    specialties: ["Creative Cuts", "Color Services", "Styling"],
  },
];

export async function seedDatabase() {
  try {
    const existingServices = await db.select().from(services);
    if (existingServices.length === 0) {
      console.log("Seeding services...");
      await db.insert(services).values(seedServices);
      console.log("Services seeded successfully");
    }

    const existingTeam = await db.select().from(teamMembers);
    if (existingTeam.length === 0) {
      console.log("Seeding team members...");
      await db.insert(teamMembers).values(seedTeamMembers);
      console.log("Team members seeded successfully");
    }

    console.log("Database seeding complete");
  } catch (error) {
    console.error("Error seeding database:", error);
  }
}
