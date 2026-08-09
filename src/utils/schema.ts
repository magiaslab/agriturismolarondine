import { LODGING_ID, SITE_NAME, SITE_URL } from './seo';

/** Dati strutturati centralizzati — valori verificati dal repo / conferma utente. */
export const lodgingBusiness = {
  '@context': 'https://schema.org',
  '@type': 'LodgingBusiness',
  '@id': LODGING_ID,
  name: SITE_NAME,
  description:
    'Ospitalità a Bolgheri Costa degli Etruschi - Agriturismo familiare immerso nei vigneti di Bolgheri',
  url: SITE_URL,
  telephone: '+39 0565 749638',
  email: 'info@agriturismolarondine.it',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Località Campo al Noce 151',
    addressLocality: 'Bolgheri',
    addressRegion: 'Toscana',
    postalCode: '57022',
    addressCountry: 'IT',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 43.22191,
    longitude: 10.5784,
  },
  // Da public/locales: Check-in 15:00–18:00, Check-out entro 10:00
  checkinTime: '15:00',
  checkoutTime: '10:00',
  priceRange: '€€',
  petsAllowed: true,
  amenityFeature: [
    { '@type': 'LocationFeatureSpecification', name: 'Wi-Fi gratuito', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Parcheggio gratuito', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Pet friendly', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Aria condizionata', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Lavatrice in comune', value: true },
  ],
  image: [`${SITE_URL}/assets/img/export (1).png`, `${SITE_URL}/assets/img/sfondohome.webp`],
  // Profili verificati (HTTP 302 verso pagine live)
  sameAs: [
    'https://www.facebook.com/agriturismolarondine',
    'https://www.instagram.com/agriturismolarondine',
  ],
  areaServed: {
    '@type': 'Place',
    name: 'Bolgheri, Costa degli Etruschi, Toscana',
  },
} as const;

export type ApartmentKey = 'jolly' | 'coccinella' | 'farfalla' | 'libellula';

/**
 * Metrature = somma delle stanze pubblicate in translation.json (senza bagno).
 * Da confermare con metratura totale ufficiale.
 */
export const apartments: Record<
  ApartmentKey,
  {
    name: string;
    nameEn: string;
    description: string;
    descriptionEn: string;
    path: string;
    pathEn: string;
    occupancy: number;
    floorSizeMq: number;
    petsAllowed: boolean;
    balcony: boolean;
    wheelchairAccessible: boolean;
    numberOfRooms: number;
  }
> = {
  jolly: {
    name: 'Appartamento Jolly',
    nameEn: 'Jolly Apartment',
    description: 'Bilocale al piano terra attrezzato per ospiti con disabilità',
    descriptionEn: 'Ground-floor one-bedroom apartment equipped for guests with disabilities',
    path: '/jolly/',
    pathEn: '/en/jolly/',
    occupancy: 4,
    floorSizeMq: 29,
    petsAllowed: true,
    balcony: false,
    wheelchairAccessible: true,
    numberOfRooms: 2,
  },
  coccinella: {
    name: 'Appartamento Coccinella',
    nameEn: 'Coccinella Apartment',
    description: 'Bilocale al primo piano per 2–3 ospiti',
    descriptionEn: 'First-floor one-bedroom apartment for 2–3 guests',
    path: '/coccinella/',
    pathEn: '/en/coccinella/',
    occupancy: 3,
    floorSizeMq: 29,
    petsAllowed: true,
    balcony: false,
    wheelchairAccessible: false,
    numberOfRooms: 2,
  },
  farfalla: {
    name: 'Appartamento Farfalla',
    nameEn: 'Farfalla Apartment',
    description: 'Trilocale al primo piano con balcone panoramico, fino a 6 ospiti',
    descriptionEn: 'First-floor two-bedroom apartment with panoramic balcony, up to 6 guests',
    path: '/farfalla/',
    pathEn: '/en/farfalla/',
    occupancy: 6,
    floorSizeMq: 54,
    petsAllowed: true,
    balcony: true,
    wheelchairAccessible: false,
    numberOfRooms: 3,
  },
  libellula: {
    name: 'Appartamento Libellula',
    nameEn: 'Libellula Apartment',
    description: 'Trilocale al primo piano con balcone, fino a 5 ospiti',
    descriptionEn: 'First-floor two-bedroom apartment with balcony, up to 5 guests',
    path: '/libellula/',
    pathEn: '/en/libellula/',
    occupancy: 5,
    floorSizeMq: 49,
    petsAllowed: true,
    balcony: true,
    wheelchairAccessible: false,
    numberOfRooms: 3,
  },
};

export function getLodgingBusinessSchema() {
  return {
    ...lodgingBusiness,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Appartamenti Agriturismo',
      itemListElement: (Object.keys(apartments) as ApartmentKey[]).map((key) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'LodgingUnit',
          '@id': `${SITE_URL}${apartments[key].path}#unit`,
          name: apartments[key].name,
          description: apartments[key].description,
          url: `${SITE_URL}${apartments[key].path}`,
        },
      })),
    },
  };
}

export function getApartmentSchema(key: ApartmentKey, locale: 'it' | 'en' = 'it') {
  const apt = apartments[key];
  const path = locale === 'en' ? apt.pathEn : apt.path;
  const amenityFeature: Array<Record<string, unknown>> = [
    { '@type': 'LocationFeatureSpecification', name: 'Wi-Fi', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Air conditioning', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Full kitchen', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'TV', value: true },
  ];
  if (apt.balcony) {
    amenityFeature.push({ '@type': 'LocationFeatureSpecification', name: 'Balcony', value: true });
  }
  if (apt.wheelchairAccessible) {
    amenityFeature.push({
      '@type': 'LocationFeatureSpecification',
      name: 'Wheelchair accessible',
      value: true,
    });
  }

  return {
    '@context': 'https://schema.org',
    '@type': ['Accommodation', 'LodgingUnit'],
    '@id': `${SITE_URL}${path}#unit`,
    name: locale === 'en' ? apt.nameEn : apt.name,
    description: locale === 'en' ? apt.descriptionEn : apt.description,
    url: `${SITE_URL}${path}`,
    numberOfRooms: apt.numberOfRooms,
    occupancy: {
      '@type': 'QuantitativeValue',
      maxValue: apt.occupancy,
      unitText: 'guests',
    },
    floorSize: {
      '@type': 'QuantitativeValue',
      value: apt.floorSizeMq,
      unitCode: 'MTK',
    },
    petsAllowed: apt.petsAllowed,
    amenityFeature,
    containedInPlace: { '@id': LODGING_ID },
  };
}

export function getFaqSchema(locale: 'it' | 'en' = 'it') {
  const faqs =
    locale === 'en'
      ? [
          {
            q: 'Are pets allowed at Agriturismo La Rondine?',
            a: 'Yes, the farmhouse is pet friendly. Small and medium dogs are welcome with a surcharge of €7 per day.',
          },
          {
            q: 'How far is the farmhouse from the sea?',
            a: 'The property is about 6 km from the Etruscan Coast beaches, roughly a 10-minute drive.',
          },
          {
            q: 'What are the check-in and check-out times?',
            a: 'Check-in is from 3:00 PM to 6:00 PM. Check-out is by 10:00 AM.',
          },
          {
            q: 'Is there a washing machine?',
            a: 'Yes, a shared washing machine is available for guests.',
          },
          {
            q: 'Is parking available?',
            a: 'Yes, free parking is available on site for guests.',
          },
        ]
      : [
          {
            q: "Gli animali sono ammessi all'Agriturismo La Rondine?",
            a: "Sì, l'agriturismo è pet friendly. Animali di taglia piccola e media sono ammessi con un supplemento di € 7,00 al giorno.",
          },
          {
            q: "A che distanza si trova l'agriturismo dal mare?",
            a: 'La struttura si trova a circa 6 km dalle spiagge della Costa degli Etruschi, circa 10 minuti in auto.',
          },
          {
            q: 'Quali sono gli orari di check-in e check-out?',
            a: 'Check-in dalle ore 15:00 alle 18:00. Check-out entro le ore 10:00.',
          },
          {
            q: "C'è una lavatrice a disposizione?",
            a: 'Sì, è disponibile una lavatrice in comune per gli ospiti.',
          },
          {
            q: "C'è il parcheggio?",
            a: 'Sì, è disponibile parcheggio gratuito in loco per gli ospiti.',
          },
        ];

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: a,
      },
    })),
  };
}
