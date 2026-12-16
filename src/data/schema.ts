import { site, atvFleet, atvFromRate } from './site';

/**
 * AutoRental is a schema.org subtype of LocalBusiness and is the closest
 * standard match for a vehicle rental operation. additionalType points at the
 * Wikidata entity for ATV so machine readers get the vehicle class too.
 */
export const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'AutoRental',
  '@id': `${site.url}/#business`,
  additionalType: 'https://www.wikidata.org/wiki/Q188841',
  name: site.name,
  description: `Self-drive ATV rentals in Santa Teresa, Costa Rica, from $${atvFromRate} per day. Honda 250cc to 520cc quads, plus Honda Pioneer side-by-side (UTV) rentals and guided ATV tours. Helmets included. Delivery to hotels in Santa Teresa, Mal País, Playa Carmen, Playa Hermosa, Cóbano and Cabuya; a delivery fee may apply depending on location.`,
  url: site.url,
  telephone: site.phoneDisplay,
  // Google uses this in rich results, so it must resolve. Points at the real
  // fleet photo rather than a path that does not exist.
  image: [
    `${site.url}/photos/fleet-honda-side-1200.webp`,
    `${site.url}/photos/fleet-honda-river-1200.webp`,
    `${site.url}/photos/utv-pioneer-pair-1200.webp`,
  ],
  logo: `${site.url}/logo.png`,
  priceRange: '$$',
  currenciesAccepted: 'CRC, USD',
  paymentAccepted: 'Cash, Credit Card',
  // No streetAddress, geo or hasMap — this is a delivery-only business with no
  // fixed storefront or GPS pin. `areaServed` below is what actually describes
  // where it operates.
  address: {
    '@type': 'PostalAddress',
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    addressCountry: site.address.country,
  },
  openingHoursSpecification: site.hours.map((block) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: block.days,
    opens: block.opens,
    closes: block.closes,
  })),
  areaServed: site.areaServed.map((area) => ({
    '@type': 'Place',
    name: area,
  })),
  sameAs: site.socialProfiles,
};

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: site.name,
  url: site.url,
  inLanguage: 'en',
  publisher: { '@id': `${site.url}/#business` },
};

/**
 * One flat Offer per machine (no itemOffered, see note below), each carrying the tiered daily rate as
 * UnitPriceSpecifications (unitCode DAY) with the rental-length band each tier
 * applies to. Rates come from site.ts, so they cannot drift from the page.
 */
export function fleetOffersSchema(url: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'ATV rental in Santa Teresa, Costa Rica',
    serviceType: 'ATV rental',
    url,
    provider: { '@id': `${site.url}/#business` },
    areaServed: site.areaServed.map((area) => ({ '@type': 'Place', name: area })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'ATV rental rates',
      itemListElement: atvFleet.map((model) => ({
        '@type': 'Offer',
        name: `${model.name} ATV rental`,
        url,
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        description: `${model.transmission} ${model.name} ATV, rented by the 24-hour day ($${model.rate24h}), one day minimum.`,
        image: `${site.url}/photos/${model.photo}-1200.webp`,
        // No itemOffered: Google read the nested per-model entity as a Product
        // missing offers/review/aggregateRating (Search Console, Oct 2026).
        // Keeping the offer flat leaves Google nothing to classify as a product.
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: model.rate24h,
          priceCurrency: 'USD',
          unitCode: 'DAY',
          name: 'Per 24-hour day',
          eligibleQuantity: { '@type': 'QuantitativeValue', unitCode: 'DAY', minValue: 1 },
        },
      })),
    },
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}

export function serviceSchema(opts: {
  name: string;
  description: string;
  url: string;
  serviceType?: string;
  offers?: { price: number; description: string }[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: opts.name,
    description: opts.description,
    url: opts.url,
    serviceType: opts.serviceType ?? 'ATV rental',
    provider: { '@id': `${site.url}/#business` },
    areaServed: site.areaServed.map((area) => ({ '@type': 'Place', name: area })),
    ...(opts.offers?.length
      ? {
          offers: opts.offers.map((offer) => ({
            '@type': 'Offer',
            price: offer.price,
            priceCurrency: 'USD',
            description: offer.description,
          })),
        }
      : {}),
  };
}

/**
 * Dataset schema for a page that publishes original market data (the ATV
 * rental survey), so search engines and AI answers can cite it as a dataset.
 */
export function datasetSchema(opts: {
  name: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified: string;
  temporalCoverage: string;
  variables: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: opts.name,
    description: opts.description,
    url: opts.url,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified,
    temporalCoverage: opts.temporalCoverage,
    spatialCoverage: { '@type': 'Place', name: 'Santa Teresa, Mal País and Montezuma, Puntarenas, Costa Rica' },
    variableMeasured: opts.variables,
    isAccessibleForFree: true,
    license: 'https://creativecommons.org/licenses/by/4.0/',
    creator: { '@id': `${site.url}/#business` },
  };
}
