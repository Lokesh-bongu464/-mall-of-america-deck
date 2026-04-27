export const propertyStats = {
  totalArea: "5.6M",
  totalAreaUnit: "sq ft",
  stores: "520+",
  annualVisitors: "42M+",
  restaurants: "50+",
  attractions: "12+",
  jobsSupported: "96,000+",
  economicImpact: "$2.2B",
  hotelRooms: "7,000+",
  parkingSpaces: "20,000+",
  yearOpened: 1992,
  levels: 4,
};

export const keyStats = [
  { value: 42, suffix: "M+", label: "Annual Visitors", description: "More than the Grand Canyon, Graceland & Disneyland combined" },
  { value: 5.6, suffix: "M sq ft", label: "Total Space", description: "Equivalent to 9.5 million footballs or 78 football fields" },
  { value: 520, suffix: "+", label: "Retail Destinations", description: "From luxury flagships to emerging brands" },
  { value: 2.2, suffix: "B", prefix: "$", label: "Annual Economic Impact", description: "Powering Minnesota's economy" },
];

export const demographics = {
  visitorAge: [
    { range: "18-24", percentage: 18 },
    { range: "25-34", percentage: 28 },
    { range: "35-44", percentage: 22 },
    { range: "45-54", percentage: 16 },
    { range: "55+", percentage: 16 },
  ],
  householdIncome: [
    { range: "$50K-$75K", percentage: 22 },
    { range: "$75K-$100K", percentage: 24 },
    { range: "$100K-$150K", percentage: 28 },
    { range: "$150K+", percentage: 26 },
  ],
  visitorOrigin: [
    { source: "Local (MN/WI/IA/ND/SD)", percentage: 40 },
    { source: "National", percentage: 35 },
    { source: "International", percentage: 25 },
  ],
  tourismFact: "40% of visitors are tourists, with an average stay of 3+ hours",
};

export const anchorTenants = [
  { name: "Nordstrom", category: "Department Store" },
  { name: "Macy's", category: "Department Store" },
  { name: "Zara", category: "Fashion" },
  { name: "H&M", category: "Fashion" },
  { name: "Apple", category: "Technology" },
  { name: "Microsoft", category: "Technology" },
  { name: "Lululemon", category: "Athleisure" },
  { name: "Nike", category: "Sports" },
  { name: "Sephora", category: "Beauty" },
  { name: "Coach", category: "Luxury" },
  { name: "Michael Kors", category: "Luxury" },
  { name: "Kate Spade", category: "Luxury" },
  { name: "Tiffany & Co.", category: "Luxury" },
  { name: "Louis Vuitton", category: "Luxury" },
  { name: "Gucci", category: "Luxury" },
  { name: "Burberry", category: "Luxury" },
];

export const retailCategories = [
  { name: "Fashion & Apparel", count: 180, icon: "fashion" },
  { name: "Luxury & Designer", count: 45, icon: "luxury" },
  { name: "Electronics & Tech", count: 30, icon: "tech" },
  { name: "Beauty & Wellness", count: 40, icon: "beauty" },
  { name: "Sports & Active", count: 35, icon: "sports" },
  { name: "Home & Lifestyle", count: 50, icon: "home" },
  { name: "Specialty & Pop-Up", count: 60, icon: "specialty" },
];

export const diningHighlights = [
  {
    name: "FireLake Grill House",
    cuisine: "American Grill",
    description: "Upscale wood-fired cuisine with locally sourced ingredients",
    tier: "premium",
  },
  {
    name: "Twin City Grill",
    cuisine: "Classic American",
    description: "Timeless American dining with a Minnesota twist",
    tier: "premium",
  },
  {
    name: "Crave",
    cuisine: "American Fusion",
    description: "Bold flavors in a sleek, modern atmosphere",
    tier: "premium",
  },
  {
    name: "The Cheesecake Factory",
    cuisine: "American",
    description: "Legendary menu with over 250 selections",
    tier: "popular",
  },
  {
    name: "P.F. Chang's",
    cuisine: "Asian Fusion",
    description: "Wok-fired favorites with a modern edge",
    tier: "popular",
  },
  {
    name: "Shake Shack",
    cuisine: "Fast Casual",
    description: "Iconic burgers, shakes, and fries",
    tier: "casual",
  },
];

export const diningStats = [
  { value: "50+", label: "Dining Destinations" },
  { value: "20+", label: "Cuisines Represented" },
  { value: "4", label: "Full-Service Restaurants" },
  { value: "2", label: "Food Halls" },
];

export const attractions = [
  {
    id: "nickelodeon",
    name: "Nickelodeon Universe",
    tagline: "North America's Largest Indoor Theme Park",
    description:
      "7 acres of jaw-dropping rides, coasters, and family entertainment — all under one roof. Over 27 rides and attractions including the Fairly Odd Coaster and SpongeBob's Rock Bottom Plunge.",
    stats: [
      { label: "Rides & Attractions", value: "27+" },
      { label: "Acres", value: "7" },
      { label: "Annual Riders", value: "8M+" },
    ],
    gradient: "from-orange-500 to-yellow-400",
  },
  {
    id: "sealife",
    name: "SEA LIFE Minnesota Aquarium",
    tagline: "An Underwater World in the Heart of the Mall",
    description:
      "Walk through a 300-foot ocean tunnel surrounded by sharks, sea turtles, jellyfish, and thousands of marine creatures. An immersive aquatic experience unlike any other.",
    stats: [
      { label: "Marine Species", value: "10,000+" },
      { label: "Ocean Tunnel", value: "300 ft" },
      { label: "Exhibits", value: "12+" },
    ],
    gradient: "from-blue-500 to-cyan-400",
  },
  {
    id: "flyover",
    name: "FlyOver America",
    tagline: "A Flight Ride Experience Like No Other",
    description:
      "Soar over America's most spectacular landscapes in this state-of-the-art flying ride. Wind, mist, and scent effects create an unforgettable multi-sensory journey.",
    stats: [
      { label: "Destinations", value: "15+" },
      { label: "Screen Height", value: "52 ft" },
      { label: "Guest Rating", value: "4.8/5" },
    ],
    gradient: "from-emerald-500 to-teal-400",
  },
  {
    id: "crayola",
    name: "Crayola Experience",
    tagline: "Where Color Comes Alive",
    description:
      "25 hands-on attractions where families create, play, and explore with color in ways you never imagined. A vibrant, immersive creative playground.",
    stats: [
      { label: "Attractions", value: "25+" },
      { label: "Sq Ft", value: "60,000" },
      { label: "Colors Available", value: "120+" },
    ],
    gradient: "from-red-500 to-pink-400",
  },
];

export const eventHighlights = [
  {
    name: "Live Concert Series",
    description: "World-class performances from top artists in an intimate venue setting",
    capacity: "2,500+",
    type: "concert",
  },
  {
    name: "Brand Activations",
    description: "Immersive pop-up experiences from global brands reaching millions of visitors",
    capacity: "Custom",
    type: "activation",
  },
  {
    name: "Product Launches",
    description: "High-impact launch events with built-in audience and media coverage",
    capacity: "5,000+",
    type: "launch",
  },
  {
    name: "Corporate Events",
    description: "Premium spaces for conferences, galas, and corporate gatherings",
    capacity: "10,000+",
    type: "corporate",
  },
  {
    name: "Holiday Programming",
    description: "Seasonal spectacles drawing record crowds year after year",
    capacity: "100,000+/week",
    type: "seasonal",
  },
  {
    name: "Celebrity Appearances",
    description: "Meet-and-greets and signings that generate massive foot traffic",
    capacity: "Varies",
    type: "celebrity",
  },
];

export const venueSpaces = [
  { name: "Rotunda", sqft: "14,000", capacity: "3,000", features: ["360° visibility", "Multi-level", "LED walls"] },
  { name: "Event Center", sqft: "20,000", capacity: "5,000", features: ["Modular layout", "Full AV", "Green rooms"] },
  { name: "North Garden", sqft: "12,000", capacity: "2,000", features: ["Natural light", "Open air feel", "Street level"] },
  { name: "Commons", sqft: "8,000", capacity: "1,500", features: ["Central location", "High ceilings", "Flexible"] },
];

export const eventStats = [
  { value: "400+", label: "Events Per Year" },
  { value: "3M+", label: "Event Attendees Annually" },
  { value: "100+", label: "Brand Partners" },
  { value: "50+", label: "Concert Performances" },
];

export const ctaPaths = [
  {
    id: "lease",
    title: "Lease Space",
    description: "From flagship stores to pop-up shops, find your perfect space in North America's most-visited destination.",
    cta: "Explore Leasing",
    href: "mailto:leasing@mallofamerica.com?subject=Leasing Inquiry",
    icon: "building",
  },
  {
    id: "sponsor",
    title: "Partner With Us",
    description: "Activate your brand in front of 42 million annual visitors through sponsorship and partnership opportunities.",
    cta: "Start a Partnership",
    href: "mailto:partnerships@mallofamerica.com?subject=Partnership Inquiry",
    icon: "handshake",
  },
  {
    id: "events",
    title: "Book an Event",
    description: "Host unforgettable events in world-class venues with built-in audiences and full-service production support.",
    cta: "Plan Your Event",
    href: "mailto:events@mallofamerica.com?subject=Event Booking Inquiry",
    icon: "calendar",
  },
];

export const navigationItems = [
  { id: "hero", label: "Home" },
  { id: "why-moa", label: "Why MOA" },
  { id: "retail", label: "Retail" },
  { id: "dining", label: "Dining" },
  { id: "attractions", label: "Attractions" },
  { id: "events", label: "Events" },
  { id: "contact", label: "Contact" },
];
