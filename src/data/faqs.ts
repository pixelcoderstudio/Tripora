import type { FAQ } from "./types";

export const faqs: FAQ[] = [
  {
    id: "demo",
    category: "General",
    question: "Is this a real travel booking website?",
    answer:
      "Tripora is a premium frontend website template by PixelCoderStudio. All destinations, prices, reviews, company information, and itineraries are editable demonstration content. No real reservations, payments, or messages are processed.",
  },
  {
    id: "personal",
    category: "General",
    question: "Can a journey be tailored to my travel style?",
    answer:
      "The sample journeys are designed to show a flexible travel offering. Use the contact form to preview a custom journey enquiry, or choose a travel style in the tours listing. In this demo, no enquiry is sent. A site owner can connect their own service to receive requests.",
  },
  {
    id: "when",
    category: "General",
    question: "When is the best time to travel?",
    answer:
      "Each destination guide includes a suggested travel season and indicative temperatures. These are general, static examples, not live forecasts. Always check current conditions, local events, and official travel advice before making real plans.",
  },
  {
    id: "booking",
    category: "Booking",
    question: "How does the demo booking process work?",
    answer:
      "Choose a tour, select your travel date and group size, choose a room, and add any optional extras. The calculator updates immediately. Complete the traveler form to see a demo confirmation. No inventory is checked, no reservation is made, and no payment is taken.",
  },
  {
    id: "availability",
    category: "Booking",
    question: "Are the dates showing live availability?",
    answer:
      "No. The date picker accepts future dates for demonstration purposes only. Real availability, capacity, and booking confirmation require a booking provider that the website owner connects separately.",
  },
  {
    id: "save",
    category: "Booking",
    question: "Can I save a trip for later?",
    answer:
      "Yes. Use the heart on any tour to save it to your collection. Saved trips are stored in localStorage on this device, without creating an account. Open the heart in the navigation to revisit your collection. Clearing browser data will remove saved trips.",
  },
  {
    id: "payment",
    category: "Payments",
    question: "Will I be charged for a demo booking?",
    answer:
      "Never. This template has no payment processor and does not ask for card details. Every amount is a sample estimate in US dollars. A real operator must connect a secure booking and payment service before accepting payments.",
  },
  {
    id: "child",
    category: "Payments",
    question: "How are child prices and extras calculated?",
    answer:
      "The demo charges children aged 2-11 at 60% of the adult tour price. Room upgrades and airport transfers are charged once per booking. The hosted dinner is charged per traveler. The photo session is charged once per group. These rules are editable in the source code.",
  },
  {
    id: "currency",
    category: "Payments",
    question: "Which currency are the prices in?",
    answer:
      "All sample prices are displayed in USD. They are estimates, not quotations, and do not include international flights, visas, insurance, or personal purchases. Currency formatting and tour prices are editable.",
  },
  {
    id: "cancel",
    category: "Cancellations",
    question: "Can I cancel a demo reservation?",
    answer:
      "There is no reservation to cancel. Demo confirmations are displayed only in your current browser session. For a production travel business, the owner must publish their actual cancellation policy and connect cancellation management to their booking provider.",
  },
  {
    id: "changes",
    category: "Cancellations",
    question: "Can I change my travel details?",
    answer:
      "Before submitting the demo form, you can change your tour, date, travelers, room, or extras and see the updated estimate. After the demo confirmation, select Plan another journey to begin again. No real itinerary is changed.",
  },
  {
    id: "included",
    category: "Tours",
    question: "What is included in a Tripora journey?",
    answer:
      "Each sample tour has a detailed inclusions list. Typically this includes handpicked accommodation, daily breakfast, a local host, selected activities, and transfers. Flights, visas, and insurance are excluded unless explicitly stated. All inclusions are illustrative.",
  },
  {
    id: "group",
    category: "Tours",
    question: "How large are the tour groups?",
    answer:
      "Our sample tours are designed for small groups, usually up to 8 or 12 travelers. The group-size limit is shown on each tour detail page and enforced by the demo booking calculator. Replace these values with your actual operator limits.",
  },
  {
    id: "children",
    category: "Tours",
    question: "Are these tours suitable for families?",
    answer:
      "The Family Trips collection showcases example family-friendly journeys. The demo calculator supports adults and children aged 2-11. Actual minimum ages, child policies, room occupancy, and accessibility should be confirmed by a real travel provider.",
  },
  {
    id: "support",
    category: "Travel Support",
    question: "How can I contact a travel specialist?",
    answer:
      "Preview the enquiry experience on our Contact page. The listed email, office, and phone are sample information, and the form does not send messages. Website owners should replace these details and connect their own email or form service.",
  },
  {
    id: "visa",
    category: "Travel Support",
    question: "Do I need a visa or travel insurance?",
    answer:
      "Requirements vary by passport, destination, and travel dates. Check official government sources for entry requirements and consult a qualified insurance provider. The template provides general demo content, not personalized immigration, health, or insurance advice.",
  },
  {
    id: "access",
    category: "Travel Support",
    question: "Can you accommodate accessibility or dietary needs?",
    answer:
      "The demo booking form includes a special requests field. A live operator should discuss accessibility, dietary requirements, and other needs directly before confirming a journey. No request entered into this demo is transmitted or acted upon.",
  },
  {
    id: "privacy",
    category: "General",
    question: "What information is stored on my device?",
    answer:
      "Only your theme preference and the IDs of saved tours are stored in localStorage. Booking details, contact forms, and newsletter emails remain in React memory and are not transmitted or saved by this template. Reloading the page clears those form details.",
  },
];
