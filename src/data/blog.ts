import { destinations } from "./destinations";
import type { Article } from "./types";

type StorySeed = {
  id: string;
  title: string;
  category: string;
  destinationId: string;
  description: string;
  image?: string;
  intro: string;
  chapters: { title: string; text: string }[];
};

const stories: StorySeed[] = [
  {
    id: "the-art-of-slow-travel",
    title: "The art of slowing down in Bali",
    category: "Slow Travel",
    destinationId: "bali",
    image: "/images/bali-terraces.jpg",
    description: "Less rushing. More feeling. A different way to discover the Island of the Gods.",
    intro:
      "There is a particular quiet that settles over the rice terraces just after sunrise. Before the scooters, before the day gets going, you can hear water moving between the fields. It is a small moment, but it tells you something important about Bali: the best experiences here rarely ask you to hurry.",
    chapters: [
      {
        title: "Stay a little longer in one place",
        text: "It is tempting to move every two nights, collecting beach towns and viewpoints. Instead, choose a base in a quieter part of Ubud and give yourself time to learn its rhythms. Find a cafe you like, take the same morning walk, and notice how quickly a place begins to feel familiar. A small, locally run guesthouse can offer a more personal introduction than a packed itinerary.",
      },
      {
        title: "Let the landscape set the pace",
        text: "Walk the terraces in the cooler part of the morning, with a local guide who can explain the subak irrigation system. What looks like a beautiful landscape is also a working community, shaped by cooperation and long-standing traditions. Stay on marked paths, ask before photographing people, and remember that these fields are someone's livelihood.",
      },
      {
        title: "Make room for the unexpected",
        text: "Leave an afternoon entirely unplanned. Perhaps you will find a family kitchen offering a cooking class, or an artisan happy to explain a craft. Perhaps you will simply read beside a pool. Slow travel is not about avoiding experiences. It is about leaving enough space to actually enjoy them, rather than thinking about what comes next.",
      },
    ],
  },
  {
    id: "a-quieter-side-of-santorini",
    title: "A quieter side of Santorini",
    category: "Destination Guides",
    destinationId: "santorini",
    description: "Beyond the famous blue domes, a more intimate Aegean island awaits.",
    intro:
      "Santorini is more than its most-photographed sunset. Away from the busy caldera lanes are villages where the afternoon is marked by the sound of church bells, vineyards protected from the wind, and tavernas where lunch becomes the whole afternoon.",
    chapters: [
      {
        title: "Start before the island wakes",
        text: "Oia in the early morning is a different place. Walk its lanes before breakfast, when the light is soft and the streets are still quiet. Stop for coffee, watch the boats below, and take your photographs without blocking a doorway or stepping into private property. Then move inland as the main viewpoints grow busy.",
      },
      {
        title: "Look beyond the caldera",
        text: "Pyrgos rewards an unhurried walk up its winding lanes. Emporio has a different character again, with narrow passages and medieval corners. These are living villages, not museum sets. Keep your voice low near homes, buy something from a local business, and allow your curiosity to lead without treating every doorway as a photograph.",
      },
      {
        title: "Taste the island itself",
        text: "The volcanic soil and dry climate shape everything from tomatoes to Assyrtiko wine. Visit a family-run vineyard to learn why the vines are trained close to the ground. Order local dishes rather than chasing familiar menus, and ask what is in season. A simple meal with a sea view can become the memory that outlasts every postcard.",
      },
    ],
  },
  {
    id: "kyoto-beyond-the-postcard",
    title: "Kyoto, beyond the postcard",
    category: "Culture & Stories",
    destinationId: "kyoto",
    description: "Hidden gardens, small rituals, and the beauty of paying attention.",
    intro:
      "Kyoto reveals itself in details: the placement of a stone, the change of a seasonal sweet, a lantern reflected in a rain-darkened lane. Its famous sights are extraordinary, but the city becomes richer when you give equal attention to what lies between them.",
    chapters: [
      {
        title: "Choose fewer temples",
        text: "Rather than trying to visit every famous temple, choose two or three that genuinely interest you. Read a little about their history before you arrive, and sit for a while instead of moving immediately to the next viewpoint. A garden experienced slowly offers something a camera alone cannot capture.",
      },
      {
        title: "Follow the seasons",
        text: "Spring blossoms and autumn colors are beautiful, but they also draw crowds. Early summer brings vivid greens, while winter can offer quiet courtyards and clear air. Whichever season you choose, look for its expression in local food, flower arrangements, and shop displays. Kyoto has a remarkable way of making the changing year visible.",
      },
      {
        title: "Practice thoughtful curiosity",
        text: "A tea ceremony or a small craft workshop can provide context that sightseeing cannot. Choose hosts who clearly explain their practice and welcome questions. In historic neighborhoods, respect photography restrictions and remember that people in traditional dress are going about their lives. Curiosity works best when it comes with consideration.",
      },
    ],
  },
  {
    id: "maldives-island-guide",
    title: "Finding your kind of island in the Maldives",
    category: "Travel Tips",
    destinationId: "maldives",
    description: "A thoughtful guide to choosing between beautiful shades of blue.",
    intro:
      "From above, the Maldives looks like a collection of tiny brushstrokes in a very large sea. At ground level, each island has its own personality. The right choice depends less on the most spectacular photograph and more on how you want your days to feel.",
    chapters: [
      {
        title: "Decide what matters most",
        text: "A beautiful house reef, a long swimming beach, a small intimate resort, or a lively choice of restaurants: few islands offer everything equally. Write down your three priorities before comparing options. If snorkeling is the reason you are traveling, ask specific questions about reef access and seasonal conditions rather than relying on a beach photograph.",
      },
      {
        title: "Understand your transfer",
        text: "Speedboat, domestic flight, and seaplane transfers create very different arrival experiences. Check operating hours, baggage rules, and connection times before booking international flights. A late arrival may require a night near the airport. These practical details are not glamorous, but getting them right makes the rest of the journey more relaxed.",
      },
      {
        title: "Leave the reef as you found it",
        text: "Never stand on coral or touch marine life. Keep a comfortable distance from turtles and rays, and choose operators with clear wildlife policies. Refillable bottles and appropriate sun protection are small but useful choices. The ocean is the reason most people come here; treating it carefully is part of enjoying it.",
      },
    ],
  },
  {
    id: "switzerland-by-rail",
    title: "Switzerland is better by the window",
    category: "Slow Travel",
    destinationId: "switzerland",
    image: "/images/switzerland-lake.jpg",
    description: "Why the journey deserves just as much attention as the destination.",
    intro:
      "A Swiss train journey is an invitation to stop checking the time. Lakes slip past, villages gather around church towers, and the mountains appear slowly enough that you can watch the landscape change. Here, getting somewhere can be the best part of the day.",
    chapters: [
      {
        title: "Build a route, not a checklist",
        text: "Choose a few connected bases rather than crossing the country every day. Lucerne, the Bernese Oberland, and a quieter lakeside village can create a varied trip without constant packing. Leave time between connections when possible, especially if you are traveling with luggage or children.",
      },
      {
        title: "Know when a pass helps",
        text: "Rail passes can be useful, but the best value depends on your exact route and which mountain journeys you plan to take. Compare individual fares with pass prices using current official information. Some premium routes and mountain lifts require separate reservations or supplements, so avoid assuming that every journey is covered.",
      },
      {
        title: "Step off the train",
        text: "The view from the window is only the beginning. Find a lakeside walking path, stop at a village bakery, or choose a gentle trail that matches the weather and your experience. Mountain conditions can change quickly. Carry layers, water, and a plan that leaves room to turn back without feeling you have missed out.",
      },
    ],
  },
  {
    id: "a-weekend-in-paris",
    title: "A Paris weekend with no to-do list",
    category: "City Notes",
    destinationId: "paris",
    description: "A neighborhood-first approach to the city everyone thinks they know.",
    intro:
      "Paris can be exhausting if you treat it as an exam. There are always more museums, monuments, and restaurants than a weekend can hold. A different approach is to choose one neighborhood at a time and give yourself permission to enjoy what is right in front of you.",
    chapters: [
      {
        title: "Begin with a neighborhood",
        text: "Choose a base that suits your rhythm rather than simply the closest hotel to a landmark. The quieter edges of the Latin Quarter, a corner of the Marais, or a residential street near Canal Saint-Martin each offer a different Paris. A good bakery and an easy transport connection can matter more than a famous address.",
      },
      {
        title: "Give one museum your attention",
        text: "Pick a collection that genuinely interests you and book ahead where needed. You do not have to see every room. Choose a few works, read their stories, and then leave while you still feel curious. Follow it with a long lunch or a walk along the river, rather than a race to the next institution.",
      },
      {
        title: "Make the ordinary memorable",
        text: "Shop for a picnic, browse a bookshop, or sit outside with a coffee and watch the street. These are not gaps between the important experiences; they are part of what makes a city feel real. A few French greetings and a patient approach go a long way toward making small encounters more pleasant.",
      },
    ],
  },
  {
    id: "cappadocia-sunrise",
    title: "A different perspective in Cappadocia",
    category: "Adventure",
    destinationId: "cappadocia",
    description: "Above the valleys, and beyond the balloon flight.",
    intro:
      "The balloons may be what brings you to Cappadocia, but the landscape has more than one way to change your perspective. Walk through a valley, step into a centuries-old cave church, or watch the light move across the rock, and the place becomes much more than a single morning.",
    chapters: [
      {
        title: "Leave more than one morning",
        text: "Balloon departures depend on safe weather conditions, and cancellations are a normal part of responsible operation. Allow several nights if a flight is a priority, and understand the operator's actual cancellation terms. Never pressure a pilot to fly. A clear morning on the ground can be beautiful too.",
      },
      {
        title: "Explore at walking pace",
        text: "The valleys have different colors and textures, and a knowledgeable guide can help you understand how people once lived within them. Wear proper shoes, carry water, and avoid unmarked or unstable cave structures. In warm weather, plan longer walks for early morning or late afternoon.",
      },
      {
        title: "Choose a stay with a story",
        text: "A cave hotel can be memorable, but comfort varies. Check ventilation, access, and stairs as carefully as the photographs. Spend time in a nearby village and visit a pottery workshop in Avanos. The living culture of the region is just as important as its extraordinary geology.",
      },
    ],
  },
  {
    id: "taste-of-istanbul",
    title: "Istanbul, one delicious discovery at a time",
    category: "Culture & Stories",
    destinationId: "istanbul",
    description: "Markets, ferries, and the meals that bring a city together.",
    intro:
      "In Istanbul, a ferry ride can be a sightseeing trip, a commute, and an excuse for tea all at once. The city is vast, but food offers a welcoming way in: a simit shared on the waterfront, a market stall, or a long conversation over breakfast.",
    chapters: [
      {
        title: "Cross the water",
        text: "Take a public ferry and let the skyline unfold at a human pace. The Asian side offers lively markets and neighborhoods with their own character. Check current timetables, keep your plans flexible, and leave time to explore rather than treating the crossing as a quick return trip.",
      },
      {
        title: "Follow the market",
        text: "A guided food walk can help you understand unfamiliar ingredients and dishes. Choose one that supports small independent businesses and keeps group sizes manageable. Tell your host about dietary requirements in advance, and do not be afraid to ask what something is or how it is traditionally eaten.",
      },
      {
        title: "Make breakfast an occasion",
        text: "Turkish breakfast rewards a slow start. Bread, cheeses, olives, vegetables, eggs, and tea become a shared table rather than a rushed fuel stop. Try regional specialties, order thoughtfully to avoid waste, and save space for the rest of the day. There is always another good thing to taste.",
      },
    ],
  },
  {
    id: "family-travel-singapore",
    title: "Small explorers, big Singapore adventures",
    category: "Travel Tips",
    destinationId: "singapore",
    description: "An easygoing family itinerary, with room for a little wonder.",
    intro:
      "Singapore makes an inviting introduction to traveling together. Transport is straightforward, green spaces are never far away, and a day can move from a futuristic garden to a neighborhood lunch without a long journey in between.",
    chapters: [
      {
        title: "Plan around the heat",
        text: "Begin outside early, take a slower indoor break during the warmest hours, and return to the gardens in the evening. Carry water, sun protection, and a small umbrella. A comfortable pace helps children stay curious, and one memorable activity is usually better than three hurried ones.",
      },
      {
        title: "Let lunch be a discovery",
        text: "Hawker centers offer a chance to try different dishes without committing the whole family to one menu. Start with familiar ingredients and add something new to share. Check stall hours, look for current hygiene guidance, and ask clearly about allergens rather than assuming a dish is suitable.",
      },
      {
        title: "Leave space for play",
        text: "Build your route around parks and places where children can move freely. The Botanic Gardens, waterfront walks, and thoughtfully chosen museums provide different kinds of stimulation. Keep a flexible backup for rain and remember that a favorite memory may come from a simple playground rather than a major attraction.",
      },
    ],
  },
  {
    id: "rome-after-the-crowds",
    title: "Rome after the crowds go home",
    category: "City Notes",
    destinationId: "rome",
    description: "Evening walks, neighborhood tables, and the art of the aperitivo.",
    intro:
      "Rome in the evening feels like a conversation continuing after the formal occasion has ended. The stone turns warm, the streets fill with local life, and the city invites you to stop looking at a map for a while.",
    chapters: [
      {
        title: "Separate sightseeing from wandering",
        text: "Book a major archaeological visit for an early time slot and give it the attention it deserves. Then leave the evening free. Trying to cover everything at once can make even remarkable places feel like tasks. Comfortable shoes, water, and realistic walking distances make a noticeable difference.",
      },
      {
        title: "Find a neighborhood table",
        text: "Look beyond restaurants that rely on a landmark view. A short walk into a residential area can lead to a more relaxed meal. Read the menu, ask about seasonal dishes, and reserve ahead when needed. Roman cooking often shines through a few well-chosen ingredients rather than elaborate presentation.",
      },
      {
        title: "Enjoy the pause before dinner",
        text: "Aperitivo is a useful reminder that the space between activities can be an activity of its own. Find a table, order something you enjoy, and watch the piazza change. You do not need a carefully staged photograph. Sometimes the best part of travel is simply being there.",
      },
    ],
  },
  {
    id: "packing-light",
    title: "Pack less. Bring home more.",
    category: "Travel Tips",
    destinationId: "phuket",
    image: "/images/maldives-beach.jpg",
    description: "A considered approach to packing for a warmer, slower escape.",
    intro:
      "Packing lightly is not about proving how little you can carry. It is about making your journey easier: fewer things to manage, simpler transfers, and more attention available for the place you have come to experience.",
    chapters: [
      {
        title: "Build a small wardrobe that works together",
        text: "Choose breathable layers in a few colors that mix easily. Plan for the actual activities on your itinerary, including respectful clothing for religious sites. One comfortable pair of walking shoes and simple sandals will often serve better than several pairs you rarely wear. Check whether laundry is available along your route.",
      },
      {
        title: "Keep essentials close",
        text: "Travel documents, necessary medication, a change of clothes, and essential chargers belong in your hand luggage. Check current airline and border rules for liquids, batteries, and medicines. Keep secure copies of important documents separately, and avoid carrying sensitive information in an unprotected shared folder.",
      },
      {
        title: "Leave a little room",
        text: "A small amount of empty space makes repacking easier and leaves room for something meaningful from your trip. Choose locally made items over generic souvenirs, and check customs rules before buying food or natural materials. The best things you bring home may not take any space in your luggage at all.",
      },
    ],
  },
  {
    id: "venice-at-first-light",
    title: "Venice belongs to the early risers",
    category: "Slow Travel",
    destinationId: "venice",
    description: "An invitation to discover a familiar city in an unfamiliar light.",
    intro:
      "Before the day gathers speed, Venice is a city of sounds: a boat engine, footsteps on stone, shutters opening above the canal. Staying overnight gives you access to this quieter rhythm, when the city feels less like an image and more like a place.",
    chapters: [
      {
        title: "Wake up without a route",
        text: "Choose a direction rather than a list of stops. Cannaregio and quieter parts of Dorsoduro reward aimless morning walks. Keep bridges and narrow lanes clear for residents, and avoid lingering on private doorsteps. Getting a little lost is enjoyable when you leave plenty of time to find your way back.",
      },
      {
        title: "Travel with the water",
        text: "The vaporetto is part of everyday life, not just a sightseeing platform. Learn the main routes, validate tickets correctly, and make room for people commuting or carrying shopping. A longer ride can show you how the city connects to its lagoon, especially if you explore beyond the busiest stops.",
      },
      {
        title: "Support the city that remains",
        text: "Choose locally owned places to eat and shops where the origin of products is clear. Respect current visitor rules and waste guidance. Venice faces complex pressures, and no individual choice solves them all, but a thoughtful overnight stay and a considerate attitude are a better starting point than treating the city as a backdrop.",
      },
    ],
  },
];

export const articles: Article[] = stories.map((story, index) => {
  const destination = destinations.find((item) => item.id === story.destinationId)!;
  return {
    id: story.id,
    title: story.title,
    category: story.category,
    description: story.description,
    image: story.image ?? destination.image,
    destinationId: story.destinationId,
    date: `2026-${String(6 - Math.floor(index / 3)).padStart(2, "0")}-${String(18 - index).padStart(2, "0")}`,
    readTime: 4,
    author: ["Olivia Bennett", "Daniel Chen", "Amara Williams"][index % 3],
    authorRole: [
      "Journey curator & slow-travel enthusiast",
      "Experience editor & cultural explorer",
      "Travel writer & thoughtful adventurer",
    ][index % 3],
    sections: [
      {
        id: "a-different-perspective",
        title: "A different perspective",
        paragraphs: [story.intro, destination.description],
      },
      ...story.chapters.map((chapter, chapterIndex) => ({
        id: `chapter-${chapterIndex + 1}`,
        title: chapter.title,
        paragraphs: [chapter.text],
      })),
      {
        id: "plan-your-journey",
        title: "A few notes for your journey",
        paragraphs: [
          `For ${destination.name}, ${destination.bestTime.toLowerCase()} is a useful starting point when considering the season. A stay of around ${destination.days.toLowerCase()} gives you room to settle in, though the right length always depends on your pace. ${destination.tip}`,
          "This article is sample editorial content for the Tripora template, not live travel advice. Opening hours, access rules, transport, and local conditions can change. Check official sources before making plans, make sure your insurance suits your activities, and leave room in your itinerary for the unexpected. The most rewarding journeys usually balance a little preparation with a little freedom.",
        ],
      },
    ],
  };
});

export const getArticle = (id: string) => articles.find((article) => article.id === id);
