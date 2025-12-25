
import React from 'react';

export const COUNTRIES = [
  "United States", "United Kingdom", "Canada", "Australia", "Germany", 
  "France", "India", "Singapore", "Japan", "Brazil", "UAE", "South Africa"
];

export const PRACTICE_AREAS = [
  "Corporate Law", "Family Law", "Criminal Law", "Intellectual Property", 
  "Immigration", "Tax Law", "Real Estate", "Employment Law", 
  "Civil Litigation", "Environmental Law", "Medical Malpractice"
];

export const LANGUAGES = [
  "English", "Spanish", "French", "German", "Mandarin", "Hindi", "Japanese", "Arabic"
];

export const INITIAL_LAWYERS = [
  {
    id: "l1",
    userId: "u1",
    name: "Aisha Ben-Ali",
    email: "aisha@example.com",
    country: "UAE",
    practiceAreas: ["Corporate Law", "Real Estate"],
    experience: 12,
    languages: ["Arabic", "English"],
    bio: "Senior legal consultant specializing in commercial transactions and international real estate law in the Gulf region.",
    rating: 4.9,
    imageUrl: "https://picsum.photos/seed/aisha/400/400"
  },
  {
    id: "l2",
    userId: "u2",
    name: "Marcus Thorne",
    email: "marcus@example.com",
    country: "United Kingdom",
    practiceAreas: ["Criminal Law", "Civil Litigation"],
    experience: 8,
    languages: ["English"],
    bio: "Trial attorney with extensive experience in high-profile criminal defense and complex civil disputes in London courts.",
    rating: 4.7,
    imageUrl: "https://picsum.photos/seed/marcus/400/400"
  },
  {
    id: "l3",
    userId: "u3",
    name: "Elena Rodriguez",
    email: "elena@example.com",
    country: "United States",
    practiceAreas: ["Immigration", "Family Law"],
    experience: 15,
    languages: ["English", "Spanish"],
    bio: "Dedicated advocate for immigration rights and family mediation with over 15 years of practice in California.",
    rating: 5.0,
    imageUrl: "https://picsum.photos/seed/elena/400/400"
  },
  {
    id: "l4",
    userId: "u4",
    name: "Hans Schmidt",
    email: "hans@example.com",
    country: "Germany",
    practiceAreas: ["Intellectual Property", "Tax Law"],
    experience: 20,
    languages: ["German", "English", "French"],
    bio: "Patent specialist and tax advisor helping tech startups navigate the complex European regulatory landscape.",
    rating: 4.8,
    imageUrl: "https://picsum.photos/seed/hans/400/400"
  }
];
