import { destinations } from "./destinations";
import type { Tour } from "./types";

const tourNames: Record<string, string> = {
  bali: "Bali, Beyond the Ordinary",
  santorini: "An Aegean Love Story",
  kyoto: "The Soul of Japan",
  maldives: "Barefoot in the Maldives",
  switzerland: "The Great Alpine Escape",
  paris: "A Parisian State of Mind",
  dubai: "Desert Dreams & City Lights",
  istanbul: "Where Two Worlds Meet",
  london: "London, Together",
  tokyo: "Tokyo After the Ordinary",
  rome: "La Dolce Vita in Rome",
  "new-york": "New York, Your Way",
  bangkok: "A Taste of Bangkok",
  cappadocia: "Above the Clouds",
  barcelona: "The Art of Barcelona",
  singapore: "Small Island, Big Adventures",
  phuket: "The Andaman Island Escape",
  venice: "A Venetian Romance",
};

const durations: Record<string, number> = {
  bali: 8,
  santorini: 6,
  kyoto: 9,
  maldives: 7,
  switzerland: 8,
  paris: 5,
  dubai: 5,
  istanbul: 5,
  london: 6,
  tokyo: 7,
  rome: 5,
  "new-york": 6,
  bangkok: 4,
  cappadocia: 4,
  barcelona: 5,
  singapore: 4,
  phuket: 7,
  venice: 4,
};

export const tours: Tour[] = destinations.map((destination, index) => {
  const duration = durations[destination.id] ?? 7;
  return {
    id: `${destination.id}-escape`,
    name: tourNames[destination.id] ?? `${destination.name}, Beautifully Yours`,
    destinationId: destination.id,
    destination: destination.name,
    country: destination.country,
    category: destination.category,
    duration,
    price: destination.budget,
    originalPrice: index % 4 === 0 ? destination.budget + 250 : undefined,
    rating: [4.9, 4.8, 4.9, 5.0, 4.9, 4.8][index % 6],
    reviews: 64 + index * 13,
    groupSize: index % 3 === 0 ? 8 : 12,
    image: destination.image,
    description: destination.description,
    highlights: [...destination.attractions, ...destination.experiences.slice(0, 2)],
    itinerary: Array.from({ length: duration }, (_, day) => {
      if (day === 0)
        return {
          title: `Welcome to ${destination.name}`,
          description: `Arrive in ${destination.name} and settle into your carefully selected boutique hotel. Meet your local host for an introduction to the neighborhood, followed by a relaxed welcome dinner. The rest of the evening is yours to unwind.`,
        };
      if (day === duration - 1)
        return {
          title: "Until next time",
          description:
            "Enjoy a final leisurely breakfast and a little time to reflect on your journey. Your included departure transfer brings you to the local airport or station. Take home a camera full of moments and a new perspective.",
        };
      const activities = [...destination.attractions, ...destination.experiences];
      if (day - 1 >= activities.length && activities.length > 0) {
        return {
          title: "A day to make your own",
          description: `Take the morning at your own pace. Revisit a favorite neighborhood, follow a recommendation from your local host, or simply find a quiet table and enjoy ${destination.name}. This day is intentionally unplanned, with your host available to suggest optional discoveries.`,
        };
      }
      const activity = activities[(day - 1) % activities.length] ?? `Explore ${destination.name}`;
      return {
        title: activity,
        description: `After breakfast, discover ${activity.toLowerCase()} with your knowledgeable local host. Enjoy a thoughtful balance of guided discovery and time to follow your own curiosity. A suggested neighborhood lunch and an unhurried afternoon round out your day.`,
      };
    }),
    included: [
      `${duration - 1} nights in handpicked accommodation`,
      "Daily breakfast and a welcome dinner",
      "English-speaking local host",
      "Shared arrival and departure transfers",
      "Activities described in the itinerary",
      "Small-group ground transport",
    ],
    excluded: [
      "International flights",
      "Travel insurance",
      "Visa and entry fees",
      "Personal purchases and gratuities",
      "Optional activities and most lunches",
    ],
    accommodation: `${duration - 1} nights in locally inspired boutique hotels, with private bathrooms and daily breakfast. Classic rooms are based on twin or double sharing, with premium and suite upgrades available in the demo calculator. Specific properties are illustrative and would be confirmed by your connected booking provider.`,
  };
});

export const getTour = (id: string) => tours.find((tour) => tour.id === id);
