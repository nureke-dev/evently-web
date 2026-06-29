export type TicketTier = {
  name: string;
  price: number;
  perk: string;
};

export type Category =
  | "Music"
  | "Festival"
  | "Tech"
  | "Sports"
  | "Arts"
  | "Comedy"
  | "Food";

export type EventItem = {
  id: string;
  title: string;
  host: string;
  category: Category;
  date: string; // ISO
  venue: string;
  city: string;
  image: string;
  blurb: string;
  description: string;
  lineup: string[];
  tiers: TicketTier[];
  featured?: boolean;
  trending?: boolean;
  soldOut?: boolean;
};

export const categories: Category[] = [
  "Music",
  "Festival",
  "Tech",
  "Sports",
  "Arts",
  "Comedy",
  "Food",
];

const img = (id: string, w = 1000) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const events: EventItem[] = [
  {
    id: "neon-nights",
    title: "Neon Nights: Live in Concert",
    host: "Aurora Collective",
    category: "Music",
    date: "2026-07-18T20:00:00",
    venue: "Almaty Arena",
    city: "Almaty",
    image: img("1501281668745-f7f57925c3b4"),
    blurb: "A stadium-scale show of light, sound and synth.",
    description:
      "Aurora Collective return with their biggest production yet — a full sensory journey of lasers, analog synths and a 12-piece live band. Doors open at 7pm; expect two hours of non-stop energy.",
    lineup: ["Aurora Collective", "Midnight Echo", "DJ Solace"],
    tiers: [
      { name: "General Admission", price: 45, perk: "Standing floor access" },
      { name: "Premium Seated", price: 89, perk: "Reserved tiered seating" },
      { name: "VIP Pit", price: 159, perk: "Front pit + merch bundle" },
    ],
    featured: true,
    trending: true,
  },
  {
    id: "summer-soundwave",
    title: "Summer Soundwave Festival",
    host: "Soundwave Live",
    category: "Festival",
    date: "2026-08-08T14:00:00",
    venue: "Central Park Grounds",
    city: "Astana",
    image: img("1533174072545-7a4b6ad7a6c3"),
    blurb: "Three days. Four stages. Forty artists.",
    description:
      "The region's flagship open-air festival is back for its fifth year. Camp under the stars, discover new acts across four stages and dance until sunrise. Food trucks and art installations all weekend.",
    lineup: ["Neon Republic", "The Wildflowers", "Kosmos", "Luna Bay", "+36 more"],
    tiers: [
      { name: "Day Pass", price: 69, perk: "Single-day entry" },
      { name: "3-Day Pass", price: 149, perk: "Full weekend access" },
      { name: "Glamping + VIP", price: 349, perk: "Tent, lounge & fast lane" },
    ],
    featured: true,
    trending: true,
  },
  {
    id: "devconf-2026",
    title: "DevConf 2026",
    host: "DevConf",
    category: "Tech",
    date: "2026-09-24T09:30:00",
    venue: "Innovation Hub",
    city: "Almaty",
    image: img("1540575467063-178a50c2df87"),
    blurb: "Two days of talks on AI, web and the future of dev.",
    description:
      "Join 2,000 engineers for keynotes, hands-on workshops and hallway-track networking. This year's themes: applied AI, edge computing and developer experience. Lunch and after-party included.",
    lineup: ["50+ speakers", "12 workshops", "Live coding stage"],
    tiers: [
      { name: "Standard", price: 120, perk: "All talks + workshops" },
      { name: "Pro", price: 220, perk: "Front rows + recordings" },
      { name: "Team (5)", price: 899, perk: "Five seats + a booth pass" },
    ],
    featured: true,
  },
  {
    id: "champions-derby",
    title: "Champions Derby: Final",
    host: "City Football League",
    category: "Sports",
    date: "2026-10-03T18:45:00",
    venue: "Astana Stadium",
    city: "Astana",
    image: img("1431324155629-1a6deb1dec8d"),
    blurb: "The season decider under the lights.",
    description:
      "Two rivals, one trophy. Witness the league final live with 40,000 fans. Gates open two hours early — arrive for the fan zone, live music and pre-match show.",
    lineup: ["Kick-off 18:45", "Fan zone from 16:30", "Half-time show"],
    tiers: [
      { name: "Stand", price: 35, perk: "General seating" },
      { name: "Centre Line", price: 75, perk: "Best view, halfway line" },
      { name: "Skybox", price: 220, perk: "Private box + catering" },
    ],
    trending: true,
  },
  {
    id: "art-after-dark",
    title: "Modern Art After Dark",
    host: "National Gallery",
    category: "Arts",
    date: "2026-07-30T19:00:00",
    venue: "National Gallery",
    city: "Almaty",
    image: img("1531058020387-3be344556be6"),
    blurb: "The gallery, reimagined — late-night, drinks in hand.",
    description:
      "Explore the new contemporary wing after hours with curator-led tours, a live ambient set and a cocktail bar in the atrium. A relaxed evening where art meets nightlife.",
    lineup: ["Curator tours", "Ambient live set", "Atrium bar"],
    tiers: [
      { name: "Entry", price: 25, perk: "Exhibition + tour" },
      { name: "Entry + Drinks", price: 45, perk: "Two-drink package" },
    ],
  },
  {
    id: "taste-of-the-city",
    title: "Taste of the City Food Fest",
    host: "Riverside Markets",
    category: "Food",
    date: "2026-08-22T12:00:00",
    venue: "Riverside Promenade",
    city: "Almaty",
    image: img("1414235077428-338989a2e8c0"),
    blurb: "60 kitchens. One unforgettable afternoon.",
    description:
      "From street eats to fine dining, sample dishes from sixty of the city's best kitchens. Chef demos, a natural-wine garden and live acoustic sets all day.",
    lineup: ["60 vendors", "Chef demo stage", "Wine garden"],
    tiers: [
      { name: "Taster", price: 20, perk: "Entry + 5 tasting tokens" },
      { name: "Foodie", price: 40, perk: "Entry + 12 tokens" },
    ],
  },
  {
    id: "standup-live",
    title: "Standup Live: Headliners",
    host: "The Comedy Cellar",
    category: "Comedy",
    date: "2026-09-12T21:00:00",
    venue: "The Comedy Cellar",
    city: "Astana",
    image: img("1516280440614-37939bbacd81"),
    blurb: "Four headliners. One sold-out room.",
    description:
      "An intimate late show featuring four of the country's sharpest comedians plus a surprise guest. 18+, two-drink minimum, no phones — just laughs.",
    lineup: ["Four headliners", "Surprise guest", "Late set 21:00"],
    tiers: [
      { name: "Standard", price: 30, perk: "Reserved seat" },
      { name: "Front Table", price: 55, perk: "Stage-side table for two" },
    ],
    soldOut: true,
  },
  {
    id: "symphony-stars",
    title: "Symphony Under the Stars",
    host: "Philharmonic Orchestra",
    category: "Arts",
    date: "2026-08-01T20:30:00",
    venue: "Open-Air Amphitheatre",
    city: "Almaty",
    image: img("1503095396549-807759245b35"),
    blurb: "A 70-piece orchestra beneath an open sky.",
    description:
      "The Philharmonic performs film and classical favorites in a candle-lit open-air amphitheatre. Bring a blanket, arrive early for the sunset prelude.",
    lineup: ["70-piece orchestra", "Film scores", "Sunset prelude"],
    tiers: [
      { name: "Lawn", price: 28, perk: "Bring-your-own blanket" },
      { name: "Seated", price: 60, perk: "Reserved chair" },
      { name: "Box", price: 130, perk: "Private box + program" },
    ],
  },
  {
    id: "city-marathon",
    title: "City Marathon 2026",
    host: "RunCity",
    category: "Sports",
    date: "2026-10-18T07:00:00",
    venue: "Downtown Start Line",
    city: "Astana",
    image: img("1452626038306-9aae5e071dd3"),
    blurb: "42km through the heart of the city.",
    description:
      "Run the flagship autumn marathon with 15,000 others — full, half and 10K distances. Chip timing, finisher medals and a riverside festival at the finish.",
    lineup: ["Full / Half / 10K", "Chip timing", "Finisher festival"],
    tiers: [
      { name: "10K", price: 30, perk: "Bib, medal, tee" },
      { name: "Half Marathon", price: 45, perk: "Bib, medal, tee" },
      { name: "Full Marathon", price: 60, perk: "Bib, medal, tee" },
    ],
  },
  {
    id: "indie-vibes",
    title: "Indie Vibes Open Air",
    host: "Rooftop Sessions",
    category: "Music",
    date: "2026-07-25T18:00:00",
    venue: "Skyline Rooftop",
    city: "Almaty",
    image: img("1470229722913-7c0e2dbbafd3"),
    blurb: "Sunset sets with the skyline as a backdrop.",
    description:
      "An intimate rooftop evening of indie and dream-pop as the sun goes down. Limited capacity, craft cocktails and the best view in the city.",
    lineup: ["Pale Waves (set)", "Local openers", "Resident DJ"],
    tiers: [
      { name: "Early Bird", price: 38, perk: "Limited release" },
      { name: "General", price: 49, perk: "Standard entry" },
    ],
    trending: true,
  },
];

export function getEvent(id: string): EventItem | undefined {
  return events.find((e) => e.id === id);
}

export function relatedEvents(event: EventItem, limit = 3): EventItem[] {
  return events
    .filter((e) => e.category === event.category && e.id !== event.id)
    .concat(events.filter((e) => e.category !== event.category))
    .filter((e) => e.id !== event.id)
    .slice(0, limit);
}

export function priceFrom(event: EventItem): number {
  return Math.min(...event.tiers.map((t) => t.price));
}
