/**
 * Single source of truth for business data.
 *
 * NAP (Name, Address, Phone) consistency is a direct local-SEO ranking factor.
 * Every place the business details appear — footer, contact page, JSON-LD
 * schema — reads from this file so the three can never drift apart.
 *
 * This is a delivery-only, service-area business: no storefront, no email
 * inbox, no fixed GPS pin. `address` is deliberately just locality/region, and
 * `areaServed` is the real source of truth for where quads actually go.
 * Remaining PLACEHOLDER values are still marked — confirm before launch.
 */

export const site = {
  name: 'Rent ATV Santa Teresa',
  domain: 'rentatvsantateresa.com',
  url: 'https://rentatvsantateresa.com',
  tagline: 'ATV rentals in Santa Teresa, Costa Rica',

  // Same line handles calls and WhatsApp.
  phoneDisplay: '+506 7238 8955',
  phoneHref: '+50672388955',

  // Digits only, country code first, no + or spaces — wa.me link format.
  whatsappNumber: '50672388955',

  // No email inbox to monitor — WhatsApp is the only contact channel, by design.

  // Confirmed: this is a delivery-only, service-area business. There is no
  // storefront customers visit and no fixed GPS pin — quads go to wherever the
  // customer is staying across the whole area in `areaServed` below. Keep the
  // address to general locality/region only; never invent a street or geo pin.
  address: {
    locality: 'Santa Teresa',
    region: 'Puntarenas',
    country: 'CR',
    countryName: 'Costa Rica',
  },

  // Confirmed: no social profiles yet. An empty array is better than a wrong one.
  socialProfiles: [] as string[],

  // Google Tag Manager container. Not tied to the domain — works the same on
  // localhost, the workers.dev preview URL, and the live domain once it's live.
  gtmId: 'GTM-N8MH829D',
  // GA4 measurement ID loaded by that container's Google tag. The booking
  // widget sends its lead event straight to it (see BookingWidget.astro).
  ga4Id: 'G-CRKZRD21G7',

  hours: [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '06:00', closes: '23:00', label: 'Every day', time: '6:00am – 11:00pm' },
  ],

  // Confirmed with the owner — the actual delivery area, not a fixed address.
  areaServed: [
    'Santa Teresa',
    'Mal País',
    'Playa Carmen',
    'Playa Hermosa',
    'Cóbano',
    'Cabuya',
    'Montezuma',
  ],
};

/**
 * ATV fleet and rates, per quad (not per person), from the operators' current
 * (high-season 2026) price sheets, before tax (`taxPercent` is added on top). All Honda. Rates are per
 * 24-hour day: there is no shorter rental, one day is the minimum, and the
 * rate is the same however long the rental (no multi-day discount shown).
 * Home page, pricing page, booking widget and the Offer schema all read these,
 * so change a rate here and nowhere else. Never name the operator on the site.
 */
export const atvFleet = [
  {
    id: 'honda250',
    name: 'Honda 250cc',
    engine: '250cc',
    transmission: 'No clutch lever',
    rate24h: 85,
    bestFor: 'First-time riders and easy days on the coast road',
    photo: 'fleet-honda-red',
    alt: 'Red Honda ATV with a front rack, parked outside a tour shop on the Nicoya Peninsula',
  },
  {
    id: 'honda420',
    name: 'Honda 420cc',
    engine: '420cc',
    transmission: 'No clutch lever',
    rate24h: 95,
    bestFor: 'An all-rounder for two riders on the dirt side roads',
    photo: 'fleet-honda-side',
    alt: 'Red Honda TRX 420cc ATV with front and rear racks and a rear cargo box, available for rent in Santa Teresa',
  },
  {
    id: 'honda500',
    name: 'Honda 500cc',
    engine: '500cc',
    transmission: 'No clutch lever',
    rate24h: 95,
    bestFor: 'Hill roads, Manzanillo and green-season mud',
    photo: 'fleet-honda-river',
    alt: 'Four red Honda ATVs with rear cargo boxes lined up in a shallow river on the Nicoya Peninsula',
  },
  {
    id: 'honda520',
    name: 'Honda 520cc',
    engine: '520cc',
    transmission: 'No clutch lever',
    rate24h: 95,
    bestFor: 'The most power, for long days out and the steepest roads',
    photo: 'atv-beach-sunset',
    alt: 'A red quad with a cargo box parked under the trees at Mar Azul beach at sunset',
  },
];

/** Costa Rica sales tax (IVA) added on top of every vehicle rental rate. */
export const taxPercent = 13;

/** Cheapest 24-hour ATV rate: the "from $X/day" figure. */
export const atvFromRate = Math.min(...atvFleet.map((q) => q.rate24h));

/** Highest 24-hour ATV rate, for "$X to $Y" ranges. */
export const atvTopRate = Math.max(...atvFleet.map((q) => q.rate24h));

/** Side-by-side (UTV), from the same price sheets. Per 24-hour day. */
export const utvFleet = [
  {
    id: 'utv5', name: '5-seat side-by-side', model: 'Honda Pioneer 1000-5', engine: '1000cc', seats: 5, rate24h: 230,
    photo: 'utv-pioneer-pair', alt: 'Two green Honda Pioneer 1000-5 side-by-sides (UTVs) parked side by side, available for rent in Santa Teresa',
  },
];

/** Cheapest 24-hour side-by-side rate: the "from $X/day" figure. */
export const utvFromRate = Math.min(...utvFleet.map((u) => u.rate24h));

/**
 * Scooter and motorbike, from the same price sheets. Every bike needs a valid
 * scooter or motorcycle licence: a car licence is not enough, even for the
 * Navi. No multi-day discount for bikes. `photo` lives in public/photos
 * (the XR photo is the XR 150, which looks the same as the XR 190).
 */
export const bikeLicence = 'a valid scooter or motorcycle licence';

export const bikeFleet = [
  {
    id: 'navi', name: 'Honda Navi', engine: '110cc', type: 'Scooter', gears: 'Automatic',
    rate24h: 50,
    bestFor: 'Beginners, the beach, dinner and the supermarket',
    photo: 'bike-navi-jungle', alt: 'Green Honda Navi 110cc scooter with a side surf rack, parked on a sandy track in Santa Teresa',
  },
  {
    id: 'xr190', name: 'Honda XR', engine: '190cc', type: 'Dual-sport', gears: 'Manual',
    rate24h: 60,
    bestFor: 'Riders with some manual experience heading onto the dirt and hill roads',
    photo: 'bike-xr150-sq', alt: 'Black Honda XR dual-sport motorbike, the same look as the XR 190 we rent in Santa Teresa',
  },
];

/** Cheapest 24-hour bike rate: the "from $X/day" figure. */
export const bikeFromRate = Math.min(...bikeFleet.map((b) => b.rate24h));

/** Guided ATV tours. Price is per ATV, 1 or 2 riders. */
export const atvTours = [
  {
    id: 'montezuma-half-day',
    name: 'Montezuma waterfall ATV tour',
    shortName: 'Half day: Montezuma falls',
    length: 'Half day, 4 to 5 hours',
    price: 180,
    stops: [
      'Leave from Santa Teresa',
      'Stop at Playa Cuevas',
      'Ride through the jungle',
      'Visit Cabuya Island, if the tide is low',
      'Arrive at the Montezuma waterfalls',
      'Free time to swim and relax',
      'Short visit to Montezuma village',
      'Ride back to Santa Teresa',
    ],
    includes: ['A local guide', 'Fruit and a drink'],
  },
  {
    id: 'waterfalls-full-day',
    name: 'Full-day waterfalls ATV tour',
    shortName: 'Full day: 3 waterfalls',
    length: 'Full day, 8 hours',
    price: 280,
    stops: ['Montezuma waterfall', 'Cóbano waterfall', 'Tangomar waterfall'],
    includes: ['A local guide'],
  },
];

/**
 * Delivery to where the guest is staying. A delivery fee may apply depending
 * on the location and the operator, so the site never promises free delivery
 * or quotes a fee: it asks for the location so the cost can be confirmed.
 */
export const deliveryNote = 'A delivery fee may apply depending on where you are staying, so send your location and we will confirm it before you book.';

/** Pre-fills the WhatsApp message so an inquiry arrives with context attached. */
export function whatsappLink(message = "Hi! I'd like to rent an ATV in Santa Teresa.") {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/* Sentence case, matching the reference's written voice. */
export const nav = [
  {
    label: 'Rentals',
    children: [
      { label: 'ATVs in Santa Teresa', href: '/' },
      { label: 'ATVs in Mal País', href: '/atv-rentals-mal-pais' },
      { label: 'ATVs in Montezuma', href: '/atv-rentals-montezuma' },
      { label: 'UTV / side-by-side', href: '/utv-rentals-santa-teresa' },
      { label: 'Scooters & motorbikes', href: '/scooter-rental-santa-teresa' },
    ],
  },
  { label: 'Tours', href: '/atv-tours-santa-teresa' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Blog', href: '/blog' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
];
