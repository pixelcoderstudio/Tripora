export type Destination = {
  id: string;
  name: string;
  country: string;
  continent: string;
  category: string;
  image: string;
  description: string;
  bestTime: string;
  days: string;
  budget: number;
  temperature: string;
  attractions: string[];
  experiences: string[];
  tip: string;
  gallery: { src: string; alt: string }[];
};

export type Tour = {
  id: string;
  name: string;
  destinationId: string;
  destination: string;
  country: string;
  category: string;
  duration: number;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  groupSize: number;
  image: string;
  description: string;
  highlights: string[];
  itinerary: { title: string; description: string }[];
  included: string[];
  excluded: string[];
  accommodation: string;
};

export type Experience = {
  id: string;
  name: string;
  description: string;
  image: string;
  activity: string;
};

export type Article = {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  destinationId: string;
  date: string;
  readTime: number;
  author: string;
  authorRole: string;
  sections: { id: string; title: string; paragraphs: string[] }[];
};

export type FAQ = {
  id: string;
  category: string;
  question: string;
  answer: string;
};
export type Testimonial = {
  name: string;
  location: string;
  trip: string;
  quote: string;
  initials: string;
};

export type BookingOptions = {
  adults: number;
  children: number;
  room: "classic" | "premium" | "suite";
  extras: string[];
};
