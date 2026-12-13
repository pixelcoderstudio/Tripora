export const site = {
  name: "Tripora",
  tagline: "Discover More. Travel Beautifully.",
  description:
    "Thoughtfully curated journeys, extraordinary destinations, and a world of beautiful possibilities.",
  email: "hello@tripora.example",
  phone: "+44 20 7946 0123",
  address: "24 Bedford Square, London, WC1B 3HH",
  hours: "Monday to Friday, 9:00 AM - 6:00 PM GMT",
  studio: "PixelCoderStudio",
  marketplace: "WEBMART",
  navigation: [
    { label: "Home", to: "/" },
    { label: "Destinations", to: "/destinations" },
    { label: "Tours", to: "/tours" },
    { label: "Experiences", to: "/experiences" },
    { label: "About", to: "/about" },
    { label: "Journal", to: "/blog" },
    { label: "Contact", to: "/contact" },
  ],
};

export const categories = [
  "Adventure",
  "Beach Holidays",
  "Luxury Escapes",
  "Family Trips",
  "Cultural Tours",
  "Honeymoon",
  "Nature & Wildlife",
  "City Breaks",
];
export const continents = ["All destinations", "Europe", "Asia", "Middle East", "North America"];

export const bookingExtras = [
  {
    id: "transfer",
    name: "Private airport transfers",
    description: "Upgrade your included shared transfers to a private vehicle for the group.",
    price: 90,
  },
  {
    id: "dinner",
    name: "A taste of somewhere new",
    description: "An additional hosted local dinner for every traveler.",
    price: 65,
  },
  {
    id: "photography",
    name: "A personal photo session",
    description: "One hour with a local photographer, for your whole group.",
    price: 140,
  },
];

export const roomOptions = [
  {
    id: "classic" as const,
    name: "Classic room",
    description: "Thoughtful comfort, beautifully simple.",
    price: 0,
  },
  {
    id: "premium" as const,
    name: "Premium room",
    description: "A little more space, a wonderful view.",
    price: 180,
  },
  {
    id: "suite" as const,
    name: "Signature suite",
    description: "An exceptional stay, with room to unwind.",
    price: 420,
  },
];

export const team = [
  {
    name: "Olivia Bennett",
    role: "Founder & Journey Curator",
    initials: "OB",
    bio: "A lover of quiet coastlines, independent hotels, and journeys that take the scenic route.",
  },
  {
    name: "Daniel Chen",
    role: "Head of Experiences",
    initials: "DC",
    bio: "Finding the people and places that turn a good holiday into an unforgettable story.",
  },
  {
    name: "Amara Williams",
    role: "Travel Design Lead",
    initials: "AW",
    bio: "Bringing a thoughtful eye and a personal touch to every detail of your adventure.",
  },
];
