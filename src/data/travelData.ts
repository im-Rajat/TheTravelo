export interface Destination {
  id: string;
  name: string;
  slug: string;
  country: string;
  region: 'Domestic' | 'International';
  activitiesCount: number;
  image: string;
  tagline: string;
  description: string;
  bestTime: string;
  idealDuration: string;
  startingPrice: number;
  highlights: string[];
  activities: string[];
}

export interface FlightDeal {
  id: string;
  airline: string;
  flightNumber: string;
  stops: string;
  duration: string;
  fromCity: string;
  fromCode: string;
  toCity: string;
  toCode: string;
  cabinClass: 'Economy' | 'Business';
  price: number;
  image: string;
  departureTime: string;
  arrivalTime: string;
  baggage: string;
  category: 'Domestic' | 'International';
}

export interface CruisePackage {
  id: string;
  name: string;
  line: string;
  route: string;
  departurePort: string;
  duration: string;
  startingPrice: number;
  image: string;
  sailDate: string;
  rating: number;
  highlights: string[];
  cabins: string[];
}

export interface HotelListing {
  id: string;
  name: string;
  city: string;
  country: string;
  stars: number;
  rating: number;
  reviewsCount: number;
  pricePerNight: number;
  image: string;
  type: 'Luxury Resort' | 'Boutique Hotel' | 'City Hotel' | 'Heritage Stay';
  amenities: string[];
  region: 'Domestic' | 'International';
}

export interface VisaService {
  id: string;
  country: string;
  code: string;
  visaType: string;
  processingTime: string;
  validity: string;
  stayDuration: string;
  fee: number;
  image: string;
  approvalRate: string;
  documents: string[];
  popular?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  review: string;
  trip: string;
  date: string;
}

export const SITE_CONTACT = {
  phoneDisplay: '+91-8800637890',
  phoneFooter: '+91 8800637890',
  phoneHref: 'tel:+918800637890',
  whatsappUrl: 'https://wa.me/918800637890',
  email: 'concierge@travelo.in',
};

export const DESTINATIONS: Destination[] = [
  {
    id: 'kashmir',
    name: 'Kashmir',
    slug: 'kashmir',
    country: 'India',
    region: 'Domestic',
    activitiesCount: 8,
    image: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=900&q=80',
    tagline: 'Paradise on Earth — Dal Lake, meadows & snow-capped peaks',
    description:
      'Glide across serene Dal Lake in a traditional shikara, ride the Gulmarg Gondola above alpine clouds, and unwind in pine-fringed valleys across Pahalgam and Sonamarg.',
    bestTime: 'March – October (Snow: Dec – Feb)',
    idealDuration: '5 Nights / 6 Days',
    startingPrice: 24999,
    highlights: ['Dal Lake Houseboat', 'Gulmarg Gondola', 'Pahalgam Valley', 'Mughal Gardens'],
    activities: [
      'Shikara Ride on Dal Lake',
      'Gulmarg Gondola Phase 1 & 2',
      'Betaab & Aru Valley Excursion',
      'Srinagar Old City Heritage Walk',
      'Sonamarg Glacier Pony Trail',
      'Luxury Houseboat Stay',
      'Saffron Field Visit in Pampore',
      'Wazwan Culinary Experience',
    ],
  },
  {
    id: 'coorg',
    name: 'Coorg',
    slug: 'coorg',
    country: 'India',
    region: 'Domestic',
    activitiesCount: 5,
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=900&q=80',
    tagline: 'Misty coffee estates, waterfalls & tranquil rainforest retreats',
    description:
      'Tucked in the Western Ghats, Coorg welcomes travelers with emerald coffee plantations, cool mountain mist, cascading Abbey Falls, and boutique estate bungalows.',
    bestTime: 'October – March',
    idealDuration: '3 Nights / 4 Days',
    startingPrice: 14499,
    highlights: ['Estate Homestays', 'Abbey Falls', 'Raja’s Seat Sunset', 'Dubare Camp'],
    activities: [
      'Guided Coffee Plantation Walk',
      'Abbey Falls & Mandalapatti Jeep Ride',
      'Dubare Elephant Camp Visit',
      'Sunset at Raja’s Seat Viewpoint',
      'Namdroling Monastery Tour',
    ],
  },
  {
    id: 'darjeeling',
    name: 'Darjeeling',
    slug: 'darjeeling',
    country: 'India',
    region: 'Domestic',
    activitiesCount: 6,
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=900&q=80',
    tagline: 'Himalayan sunrises, heritage toy train & world-famous tea gardens',
    description:
      'Wake up to golden light over Kanchenjunga, sip single-estate first flush tea, and ride the UNESCO Darjeeling Himalayan Railway through colonial hill stations.',
    bestTime: 'March – May & Oct – Dec',
    idealDuration: '4 Nights / 5 Days',
    startingPrice: 16999,
    highlights: ['Tiger Hill Sunrise', 'Toy Train Ride', 'Happy Valley Tea Estate', 'Batasia Loop'],
    activities: [
      'Tiger Hill Kanchenjunga Sunrise',
      'Darjeeling Himalayan Toy Train',
      'Tea Tasting at Happy Valley Estate',
      'Padmaja Naidu Himalayan Zoo',
      'Peace Pagoda & Japanese Temple',
      'Mall Road Evening Stroll',
    ],
  },
  {
    id: 'kerala',
    name: 'Kerala',
    slug: 'kerala',
    country: 'India',
    region: 'Domestic',
    activitiesCount: 7,
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=80',
    tagline: 'Emerald backwaters, misty tea hills & Ayurvedic coastal bliss',
    description:
      'Drift slowly through palm-lined Alleppey lagoons aboard a private kettuvallam, explore Munnar’s rolling tea slopes, and watch Kathakali performances in historic Fort Kochi.',
    bestTime: 'September – March',
    idealDuration: '5 Nights / 6 Days',
    startingPrice: 21499,
    highlights: ['Alleppey Houseboat', 'Munnar Tea Hills', 'Fort Kochi', 'Periyar Wildlife'],
    activities: [
      'Overnight Private Houseboat Cruise',
      'Munnar Tea Museum & Eravikulam Park',
      'Fort Kochi Chinese Fishing Nets Walk',
      'Traditional Ayurvedic Spa Session',
      'Periyar Lake Boat Safari',
      'Kathakali Classical Dance Show',
      'Kovalam Sunset Beach Evening',
    ],
  },
  {
    id: 'goa',
    name: 'Goa',
    slug: 'goa',
    country: 'India',
    region: 'Domestic',
    activitiesCount: 6,
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=900&q=80',
    tagline: 'Sun-drenched beaches, Portuguese heritage & vibrant coastal dining',
    description:
      'From boutique cliffside villas in South Goa to Fontainhas Latin Quarter lanes and lively sunset beach clubs up north, Goa blends effortless luxury with tropical energy.',
    bestTime: 'November – February',
    idealDuration: '3 Nights / 4 Days',
    startingPrice: 12999,
    highlights: ['South Goa Resorts', 'Fontainhas Walk', 'Sunset Yacht Cruise', 'Dudhsagar Falls'],
    activities: [
      'Private Mandovi Sunset Cruise',
      'Fontainhas Heritage Quarter Walk',
      'Dudhsagar Waterfall Jeep Safari',
      'Grande Island Scuba & Snorkeling',
      'North Goa Beach Club Hopping',
      'Old Goa Basilica & Spice Farm Tour',
    ],
  },
  {
    id: 'bali',
    name: 'Bali',
    slug: 'bali',
    country: 'Indonesia',
    region: 'International',
    activitiesCount: 9,
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=80',
    tagline: 'Emerald rice terraces, sacred temples & private pool villas',
    description:
      'Unwind inside Ubud’s lush jungle villas, chase hidden waterfalls, visit dramatic cliffside temples in Uluwatu, and sail out to turquoise coves in Nusa Penida.',
    bestTime: 'April – October',
    idealDuration: '5 Nights / 6 Days',
    startingPrice: 42999,
    highlights: ['Ubud Pool Villa', 'Nusa Penida Tour', 'Uluwatu Kecak Dance', 'Tegalalang Terraces'],
    activities: [
      'Nusa Penida West Coast Day Trip',
      'Tegalalang Rice Terrace & Swing',
      'Uluwatu Temple & Sunset Kecak Dance',
      'Mount Batur Sunrise Trek',
      'Floating Breakfast in Private Villa',
      'Ubud Art Market & Monkey Forest',
      'Tirta Empul Water Purification Ritual',
      'Seminyak Beachfront Sunset Dining',
      'Balinese Couples Spa Treatment',
    ],
  },
  {
    id: 'dubai',
    name: 'Dubai',
    slug: 'dubai',
    country: 'UAE',
    region: 'International',
    activitiesCount: 10,
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80',
    tagline: 'Futuristic skyline, golden desert dunes & effortless luxury',
    description:
      'Ascend Burj Khalifa at sunset, bash golden dunes on a private desert safari, cruise past Dubai Marina on a luxury yacht, and shop designer promenades.',
    bestTime: 'November – April',
    idealDuration: '4 Nights / 5 Days',
    startingPrice: 38999,
    highlights: ['Burj Khalifa 124/125', 'Desert Safari BBQ', 'Marina Yacht Cruise', 'Museum of the Future'],
    activities: [
      'Burj Khalifa At The Top Sunset Entry',
      'Premium Red Dunes Desert Safari',
      'Dubai Marina Dhow / Yacht Dinner Cruise',
      'Museum of the Future Guided Entry',
      'Abu Dhabi Grand Mosque Day Excursion',
      'Dubai Frame & Old Souk Abra Ride',
      'Palm Jumeirah & Atlantis Aquaventure',
      'Miracle Garden & Global Village',
      'La Perle Live Aqua Show',
      'VIP Airport Chauffeur & Fast-Track Visa',
    ],
  },
  {
    id: 'thailand',
    name: 'Thailand',
    slug: 'thailand',
    country: 'Thailand',
    region: 'International',
    activitiesCount: 8,
    image: 'https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=900&q=80',
    tagline: 'Limestone bays, ornate temples, night markets & island hopping',
    description:
      'Blend Bangkok’s golden palaces and buzzing rooftop scene with limestone cliffs in Krabi and turquoise Phi Phi island lagoons on a seamless multi-city itinerary.',
    bestTime: 'November – April',
    idealDuration: '5 Nights / 6 Days',
    startingPrice: 34499,
    highlights: ['Phi Phi Speedboat', 'Bangkok Grand Palace', 'Krabi 4-Island Tour', 'Chao Phraya Cruise'],
    activities: [
      'Phi Phi & Maya Bay Speedboat Tour',
      'Bangkok Grand Palace & Wat Pho',
      'Chao Phraya Luxury Dinner Cruise',
      'Krabi Sunset 4-Island Longtail Boat',
      'Elephant Sanctuary Ethical Visit',
      'Coral Island Parasailing & Jet Ski',
      'Chiang Mai or Phuket Old Town Walk',
      'IconSiam & Floating Market Tour',
    ],
  },
  {
    id: 'meghalaya',
    name: 'Meghalaya',
    slug: 'meghalaya',
    country: 'India',
    region: 'Domestic',
    activitiesCount: 6,
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80',
    tagline: 'Living root bridges, crystal Dawki waters & cloud-swept plateaus',
    description:
      'Journey through the abode of clouds from Shillong’s pine hills to Cherrapunji’s dramatic waterfalls and glass-clear emerald boating on the Umngot River in Dawki.',
    bestTime: 'October – April',
    idealDuration: '4 Nights / 5 Days',
    startingPrice: 19999,
    highlights: ['Dawki Crystal River', 'Double Decker Root Bridge', 'Nohkalikai Falls', 'Mawlynnong Village'],
    activities: [
      'Dawki River Clear-Water Boating',
      'Double Decker Living Root Bridge Hike',
      'Nohkalikai & Seven Sisters Falls',
      'Mawlynnong Cleanest Village Walk',
      'Mawsmai Limestone Cave Exploration',
      'Umiam Lake Sunset Viewpoint',
    ],
  },
  {
    id: 'paris',
    name: 'Paris',
    slug: 'paris',
    country: 'France',
    region: 'International',
    activitiesCount: 8,
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=80',
    tagline: 'Timeless boulevards, art masterpieces & iconic Seine evenings',
    description:
      'Toast beneath the sparkling Eiffel Tower, wander Montmartre’s cobblestone lanes, admire the Louvre, and cruise softly along the illuminated Seine River.',
    bestTime: 'April – June & Sept – Oct',
    idealDuration: '5 Nights / 6 Days',
    startingPrice: 89999,
    highlights: ['Eiffel Tower Summit', 'Seine Evening Cruise', 'Louvre Fast-Track', 'Versailles Palace'],
    activities: [
      'Eiffel Tower Priority Summit Access',
      'Seine River Glass-Boat Dinner Cruise',
      'Louvre Museum Skip-the-Line Tour',
      'Palace of Versailles Gardens Visit',
      'Montmartre & Sacré-Cœur Walking Tour',
      'Disneyland Paris 1-Day Pass',
      'Champs-Élysées & Arc de Triomphe',
      'Artisan Patisserie & Café Experience',
    ],
  },
  {
    id: 'jaipur',
    name: 'Jaipur',
    slug: 'jaipur',
    country: 'India',
    region: 'Domestic',
    activitiesCount: 6,
    image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=900&q=80',
    tagline: 'Royal Rajputana palaces, sandstone forts & vibrant bazaars',
    description:
      'Step into India’s regal Pink City with stays in restored heritage havelis, sunrise views over Amber Fort, and private guided tours of Hawa Mahal and City Palace.',
    bestTime: 'October – March',
    idealDuration: '3 Nights / 4 Days',
    startingPrice: 13499,
    highlights: ['Amber Fort', 'Hawa Mahal', 'Heritage Haveli Stay', 'Nahargarh Sunset'],
    activities: [
      'Amber Fort & Sheesh Mahal Guided Tour',
      'Hawa Mahal & Jantar Mantar Walk',
      'City Palace Private Courtyard Access',
      'Sunset Drinks Overlooking Nahargarh',
      'Block-Printing Workshop in Sanganer',
      'Royal Rajasthani Thali Evening',
    ],
  },
  {
    id: 'mauritius',
    name: 'Mauritius',
    slug: 'mauritius',
    country: 'Mauritius',
    region: 'International',
    activitiesCount: 7,
    image: 'https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=900&q=80',
    tagline: 'Turquoise lagoons, coral reefs & barefoot Indian Ocean luxury',
    description:
      'Relax on powdery white-sand beaches, sail by catamaran to Île aux Cerfs, marvel at Chamarel’s seven-colored earth, and indulge in all-inclusive beachfront resorts.',
    bestTime: 'May – December',
    idealDuration: '5 Nights / 6 Days',
    startingPrice: 64999,
    highlights: ['Île aux Cerfs Catamaran', 'Seven Colored Earth', 'Beachfront Resorts', 'Coral Snorkeling'],
    activities: [
      'Full-Day Catamaran to Île aux Cerfs',
      'Chamarel Seven Colored Earth & Waterfall',
      'Grand Baie & Northern Islands Tour',
      'Underwater Sea Walk & Snorkeling',
      'Port Louis Market & Pamplemousses Garden',
      'Dolphin Spotting Morning Cruise',
      'Sunset Beachfront Fine Dining',
    ],
  },
];

export const FLIGHT_DEALS: FlightDeal[] = [
  {
    id: 'fl-1',
    airline: 'Air India',
    flightNumber: 'AI 663',
    stops: 'Non-stop',
    duration: '1h 15m',
    fromCity: 'Mumbai',
    fromCode: 'BOM',
    toCity: 'Goa',
    toCode: 'GOI',
    cabinClass: 'Economy',
    price: 3899,
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=900&q=80',
    departureTime: '08:20',
    arrivalTime: '09:35',
    baggage: '15 kg check-in · 7 kg cabin',
    category: 'Domestic',
  },
  {
    id: 'fl-2',
    airline: 'IndiGo',
    flightNumber: '6E 2145',
    stops: 'Non-stop',
    duration: '1h 30m',
    fromCity: 'New Delhi',
    fromCode: 'DEL',
    toCity: 'Srinagar',
    toCode: 'SXR',
    cabinClass: 'Economy',
    price: 5499,
    image: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=900&q=80',
    departureTime: '06:45',
    arrivalTime: '08:15',
    baggage: '15 kg check-in · 7 kg cabin',
    category: 'Domestic',
  },
  {
    id: 'fl-3',
    airline: 'Emirates',
    flightNumber: 'EK 511',
    stops: 'Non-stop',
    duration: '3h 50m',
    fromCity: 'New Delhi',
    fromCode: 'DEL',
    toCity: 'Dubai',
    toCode: 'DXB',
    cabinClass: 'Economy',
    price: 18499,
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80',
    departureTime: '04:15',
    arrivalTime: '06:35',
    baggage: '30 kg check-in · 7 kg cabin',
    category: 'International',
  },
  {
    id: 'fl-4',
    airline: 'Singapore Airlines',
    flightNumber: 'SQ 503',
    stops: '1 Stop',
    duration: '8h 20m',
    fromCity: 'Bengaluru',
    fromCode: 'BLR',
    toCity: 'Bali',
    toCode: 'DPS',
    cabinClass: 'Economy',
    price: 22999,
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=80',
    departureTime: '23:10',
    arrivalTime: '10:00+1',
    baggage: '30 kg check-in · 7 kg cabin',
    category: 'International',
  },
  {
    id: 'fl-5',
    airline: 'Thai Airways',
    flightNumber: 'TG 316',
    stops: 'Non-stop',
    duration: '4h 15m',
    fromCity: 'New Delhi',
    fromCode: 'DEL',
    toCity: 'Bangkok',
    toCode: 'BKK',
    cabinClass: 'Economy',
    price: 14299,
    image: 'https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=900&q=80',
    departureTime: '03:30',
    arrivalTime: '09:15',
    baggage: '25 kg check-in · 7 kg cabin',
    category: 'International',
  },
  {
    id: 'fl-6',
    airline: 'British Airways',
    flightNumber: 'BA 138',
    stops: 'Non-stop',
    duration: '9h 45m',
    fromCity: 'Mumbai',
    fromCode: 'BOM',
    toCity: 'London',
    toCode: 'LHR',
    cabinClass: 'Business',
    price: 112999,
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=900&q=80',
    departureTime: '02:15',
    arrivalTime: '07:00',
    baggage: '2 × 32 kg check-in · Lounge Access',
    category: 'International',
  },
  {
    id: 'fl-7',
    airline: 'Air India',
    flightNumber: 'AI 805',
    stops: 'Non-stop',
    duration: '2h 10m',
    fromCity: 'New Delhi',
    fromCode: 'DEL',
    toCity: 'Mumbai',
    toCode: 'BOM',
    cabinClass: 'Business',
    price: 21499,
    image: 'https://images.unsplash.com/photo-1566552881560-0be862a7c445?auto=format&fit=crop&w=900&q=80',
    departureTime: '17:00',
    arrivalTime: '19:10',
    baggage: '35 kg check-in · Priority Boarding',
    category: 'Domestic',
  },
  {
    id: 'fl-8',
    airline: 'Vistara / Air India',
    flightNumber: 'AI 432',
    stops: 'Non-stop',
    duration: '3h 15m',
    fromCity: 'New Delhi',
    fromCode: 'DEL',
    toCity: 'Kochi',
    toCode: 'COK',
    cabinClass: 'Economy',
    price: 6899,
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=80',
    departureTime: '09:40',
    arrivalTime: '12:55',
    baggage: '15 kg check-in · 7 kg cabin',
    category: 'Domestic',
  },
  {
    id: 'fl-9',
    airline: 'Air France',
    flightNumber: 'AF 225',
    stops: 'Non-stop',
    duration: '9h 20m',
    fromCity: 'New Delhi',
    fromCode: 'DEL',
    toCity: 'Paris',
    toCode: 'CDG',
    cabinClass: 'Economy',
    price: 46999,
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=80',
    departureTime: '01:55',
    arrivalTime: '07:45',
    baggage: '23 kg check-in · Meal Included',
    category: 'International',
  },
];

export const CRUISE_PACKAGES: CruisePackage[] = [
  {
    id: 'cr-1',
    name: 'Arabian Sea Luxury Voyage',
    line: 'Cordelia Cruises',
    route: 'Mumbai → Goa → Lakshadweep → Mumbai',
    departurePort: 'Mumbai Port',
    duration: '5 Nights / 6 Days',
    startingPrice: 34999,
    image: 'https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=900&q=80',
    sailDate: 'Monthly Departures',
    rating: 4.8,
    highlights: ['All Meals Included', 'Live Broadway Shows', 'Infinity Deck Pool', 'Shore Excursions'],
    cabins: ['Interior', 'Ocean View', 'Mini Suite', 'Chairman Suite'],
  },
  {
    id: 'cr-2',
    name: 'Singapore & Penang Escape',
    line: 'Royal Caribbean',
    route: 'Singapore → Penang → Phuket → Singapore',
    departurePort: 'Marina Bay Cruise Centre',
    duration: '4 Nights / 5 Days',
    startingPrice: 48500,
    image: 'https://images.unsplash.com/photo-1599640842225-85d111c60e6b?auto=format&fit=crop&w=900&q=80',
    sailDate: 'Every Thursday',
    rating: 4.9,
    highlights: ['North Star Sky Capsule', 'Specialty Dining', 'FlowRider Surf Sim', 'Kids Club'],
    cabins: ['Interior', 'Ocean Balcony', 'Junior Suite'],
  },
  {
    id: 'cr-3',
    name: 'Mediterranean Sun & Islands',
    line: 'MSC Cruises',
    route: 'Barcelona → Marseille → Genoa → Naples → Palermo',
    departurePort: 'Barcelona',
    duration: '7 Nights / 8 Days',
    startingPrice: 79999,
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
    sailDate: 'April – October',
    rating: 4.9,
    highlights: ['5 European Ports', 'Spa & Thermal Suite', 'Fine Italian Dining', 'Evening Gala'],
    cabins: ['Fantastica Interior', 'Sea View Balcony', 'Yacht Club Suite'],
  },
  {
    id: 'cr-4',
    name: 'Arabian Gulf Winter Sailing',
    line: 'Costa Cruises',
    route: 'Dubai → Abu Dhabi → Sir Bani Yas → Doha → Dubai',
    departurePort: 'Dubai Harbour',
    duration: '7 Nights / 8 Days',
    startingPrice: 62999,
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80',
    sailDate: 'November – March',
    rating: 4.7,
    highlights: ['Private Island Stop', 'Panoramic Sky Bar', 'Family Activities', 'Visa Support'],
    cabins: ['Inside Cabin', 'Ocean View', 'Balcony Cabin'],
  },
];

export const HOTELS: HotelListing[] = [
  {
    id: 'ht-1',
    name: 'The Oberoi Sukhvilas & Spa',
    city: 'Srinagar',
    country: 'India',
    stars: 5,
    rating: 4.9,
    reviewsCount: 342,
    pricePerNight: 14500,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80',
    type: 'Luxury Resort',
    amenities: ['Breakfast Included', 'Lake View', 'Heated Pool', 'Spa'],
    region: 'Domestic',
  },
  {
    id: 'ht-2',
    name: 'W Goa Vagator Cliffside',
    city: 'Goa',
    country: 'India',
    stars: 5,
    rating: 4.8,
    reviewsCount: 518,
    pricePerNight: 18900,
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80',
    type: 'Luxury Resort',
    amenities: ['Beach Access', 'Rock Pool', 'Free Wi-Fi', 'Airport Transfer'],
    region: 'Domestic',
  },
  {
    id: 'ht-3',
    name: 'Rambagh Heritage Haveli',
    city: 'Jaipur',
    country: 'India',
    stars: 5,
    rating: 4.9,
    reviewsCount: 289,
    pricePerNight: 12200,
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=80',
    type: 'Heritage Stay',
    amenities: ['Royal Courtyard', 'Fine Dining', 'Pool', 'Heritage Walk'],
    region: 'Domestic',
  },
  {
    id: 'ht-4',
    name: 'Address Downtown Residence',
    city: 'Dubai',
    country: 'UAE',
    stars: 5,
    rating: 4.9,
    reviewsCount: 814,
    pricePerNight: 24500,
    image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=900&q=80',
    type: 'City Hotel',
    amenities: ['Burj View', 'Infinity Pool', 'Breakfast', 'Lounge Access'],
    region: 'International',
  },
  {
    id: 'ht-5',
    name: 'Sankara Ubud Jungle Retreat',
    city: 'Ubud, Bali',
    country: 'Indonesia',
    stars: 4,
    rating: 4.8,
    reviewsCount: 412,
    pricePerNight: 10800,
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=80',
    type: 'Boutique Hotel',
    amenities: ['Private Pool', 'Floating Breakfast', 'Yoga Deck', 'Spa'],
    region: 'International',
  },
  {
    id: 'ht-6',
    name: 'Maison Saint-Germain Boutique',
    city: 'Paris',
    country: 'France',
    stars: 4,
    rating: 4.7,
    reviewsCount: 263,
    pricePerNight: 21800,
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=900&q=80',
    type: 'Boutique Hotel',
    amenities: ['Central Location', 'Balcony', 'Croissant Breakfast', 'Concierge'],
    region: 'International',
  },
];

export const VISA_SERVICES: VisaService[] = [
  {
    id: 'vs-uae',
    country: 'United Arab Emirates (Dubai)',
    code: 'UAE',
    visaType: '30-Day Tourist E-Visa',
    processingTime: '24 – 48 Hours',
    validity: '60 Days',
    stayDuration: 'Up to 30 Days',
    fee: 6499,
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80',
    approvalRate: '99.4%',
    documents: ['Passport front & back scan', 'Recent white-background photo', 'Confirmed return ticket (optional)'],
    popular: true,
  },
  {
    id: 'vs-schengen',
    country: 'Schengen (Europe)',
    code: 'EU',
    visaType: 'Short-Stay Sticker Visa',
    processingTime: '12 – 15 Working Days',
    validity: 'Up to 90 Days',
    stayDuration: 'Up to 90 Days',
    fee: 11999,
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=80',
    approvalRate: '96.8%',
    documents: ['Original passport', '6-month bank statement', 'Cover letter & itinerary', 'Travel insurance'],
    popular: true,
  },
  {
    id: 'vs-singapore',
    country: 'Singapore',
    code: 'SG',
    visaType: 'Multiple-Entry E-Visa',
    processingTime: '3 – 5 Working Days',
    validity: 'Up to 2 Years',
    stayDuration: 'Up to 30 Days per visit',
    fee: 3899,
    image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=900&q=80',
    approvalRate: '99.1%',
    documents: ['Original passport', 'Form 14A (we prepare)', 'Passport photo', 'Flight & hotel reservation'],
    popular: true,
  },
  {
    id: 'vs-uk',
    country: 'United Kingdom',
    code: 'UK',
    visaType: '6-Month Standard Visitor',
    processingTime: '15 – 21 Working Days',
    validity: '6 Months',
    stayDuration: 'Up to 180 Days',
    fee: 16499,
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=900&q=80',
    approvalRate: '97.2%',
    documents: ['Passport & previous visas', 'Employment / ITR proof', '6-month bank statement', 'Biometrics appt'],
  },
  {
    id: 'vs-bali',
    country: 'Indonesia (Bali)',
    code: 'ID',
    visaType: 'E-Visa on Arrival (e-VOA)',
    processingTime: '24 Hours',
    validity: '90 Days',
    stayDuration: '30 Days (extendable)',
    fee: 3499,
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=80',
    approvalRate: '99.7%',
    documents: ['Passport scan (6+ months validity)', 'Digital headshot', 'Return flight details'],
  },
  {
    id: 'vs-vietnam',
    country: 'Vietnam',
    code: 'VN',
    visaType: '30-Day Single Entry E-Visa',
    processingTime: '3 – 4 Working Days',
    validity: '30 Days',
    stayDuration: 'Up to 30 Days',
    fee: 2999,
    image: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=900&q=80',
    approvalRate: '99.5%',
    documents: ['Passport bio-page scan', 'Passport-size digital photo', 'Port of entry details'],
  },
];

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    name: 'Ashish Verma',
    rating: 5,
    review:
      'THE TRAVELO planned our Kashmir honeymoon down to every detail! The Dal Lake houseboat, Gulmarg Gondola passes, and our driver were all phenomenal. Truly stress-free from start to finish.',
    trip: 'Kashmir Honeymoon',
    date: 'Verified Guest',
  },
  {
    id: 't-2',
    name: 'Tanya Sharma',
    rating: 5,
    review:
      'Booked our Dubai family trip and UAE visas through THE TRAVELO. Zero hidden charges, instant WhatsApp support, and amazing 4-star hotel recommendations right near Downtown.',
    trip: 'Dubai Family Escape',
    date: 'Verified Guest',
  },
  {
    id: 't-3',
    name: 'Chetan Singh',
    rating: 5,
    review:
      'Our Meghalaya group tour to Shillong and Dawki was unforgettable. Best pricing we found anywhere and super responsive travel experts!',
    trip: 'Meghalaya Group Tour',
    date: 'Verified Guest',
  },
];

export function formatINR(amount: number): string {
  return `₹ ${amount.toLocaleString('en-IN')}`;
}
