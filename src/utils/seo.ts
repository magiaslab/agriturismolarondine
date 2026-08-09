export const SITE_URL = 'https://agriturismolarondine.it';
export const SITE_NAME = 'Agriturismo La Rondine';
export const DEFAULT_OG_IMAGE = '/assets/img/export (1).jpg';
export const LODGING_ID = `${SITE_URL}/#lodging`;

export type PageSeo = {
  title: string;
  description: string;
  canonical: string;
};

/** Meta title/description per pagina (Task 1). Nessun fallback generico. */
export const pageSeo = {
  it: {
    home: {
      title: 'Agriturismo a Bolgheri con Appartamenti | La Rondine, Castagneto Carducci',
      description:
        'Agriturismo familiare tra i vigneti di Bolgheri, a 6 km dal mare. 4 appartamenti con cucina, Wi-Fi e aria condizionata. Pet friendly. Prenota al miglior prezzo.',
      canonical: `${SITE_URL}/`,
    },
    agriturismo: {
      title: "L'Agriturismo tra Bolgheri e Castagneto Carducci | La Rondine",
      description:
        'Casale ristrutturato in fondo a una strada di campagna, circondato dai nostri vigneti. Silenzio, gestione familiare e il mare della Costa degli Etruschi a 6 km.',
      canonical: `${SITE_URL}/agriturismo/`,
    },
    appartamenti: {
      title: 'Appartamenti a Bolgheri per Vacanze | Bilocali e Trilocali - La Rondine',
      description:
        'Quattro appartamenti in casale ristrutturato tra Bolgheri e Castagneto Carducci: bilocali e trilocali con cucina, climatizzatore e balcone panoramico.',
      canonical: `${SITE_URL}/appartamenti/`,
    },
    cantina: {
      title: 'Degustazione Vini DOC Bolgheri in Agriturismo | Cantina La Rondine',
      description:
        "Visita la nostra cantina tra i vigneti di Bolgheri e degusta i vini DOC in produzione. Pacchetto soggiorno + degustazione per gli ospiti dell'agriturismo.",
      canonical: `${SITE_URL}/cantina/`,
    },
    dintorni: {
      title: 'Cosa Fare a Bolgheri: Mare, Dog Beach e Terme | La Rondine',
      description:
        'Spiagge della Costa degli Etruschi a 6 km, dog beach, Cavallino Matto e terme di Sassetta. Tutto quello che puoi fare durante il soggiorno in agriturismo.',
      canonical: `${SITE_URL}/dintorni/`,
    },
    jolly: {
      title: 'Appartamento Jolly Accessibile ai Disabili | Agriturismo La Rondine',
      description:
        'Bilocale attrezzato per ospiti con disabilità, tra i vigneti di Bolgheri. Cucina completa, climatizzatore, Wi-Fi gratuito, a 6 km dal mare.',
      canonical: `${SITE_URL}/jolly/`,
    },
    coccinella: {
      title: 'Appartamento Coccinella: Bilocale a Bolgheri | Agriturismo La Rondine',
      description:
        'Bilocale per 2-4 persone nel casale tra i vigneti di Bolgheri. Cucina completa, aria condizionata, Wi-Fi e biancheria inclusa. A 6 km dal mare.',
      canonical: `${SITE_URL}/coccinella/`,
    },
    farfalla: {
      title: 'Appartamento Farfalla: Trilocale con Balcone a Bolgheri | La Rondine',
      description:
        'Trilocale con balcone panoramico sui vigneti di Bolgheri. Cucina completa, aria condizionata, Wi-Fi e biancheria inclusa. Pet friendly, 6 km dal mare.',
      canonical: `${SITE_URL}/farfalla/`,
    },
    libellula: {
      title: 'Appartamento Libellula: Trilocale con Balcone a Bolgheri | La Rondine',
      description:
        'Trilocale con balcone affacciato sulla campagna bolgherese. Cucina completa, climatizzatore, Wi-Fi gratuito. Ideale per famiglie, a 6 km dal mare.',
      canonical: `${SITE_URL}/libellula/`,
    },
    contatti: {
      title: 'Contatti e Come Raggiungerci | Agriturismo La Rondine Bolgheri',
      description:
        "Loc. Campo al Noce, Bolgheri (LI). Telefono, email e mappa per raggiungere l'agriturismo tra Castagneto Carducci e Bolgheri.",
      canonical: `${SITE_URL}/contatti/`,
    },
  },
  en: {
    home: {
      title: 'Farmhouse in Bolgheri, Tuscany with Apartments | La Rondine',
      description:
        'Family-run farmhouse among the vineyards of Bolgheri, 6 km from the sea. 4 self-catering apartments with kitchen, Wi-Fi and A/C. Pet friendly. Book direct.',
      canonical: `${SITE_URL}/en/`,
    },
    agriturismo: {
      title: 'The Farmhouse between Bolgheri and Castagneto Carducci | La Rondine',
      description:
        'A restored farmhouse at the end of a quiet country road, surrounded by our own vineyards. Silence, family hospitality and the Etruscan Coast 6 km away.',
      canonical: `${SITE_URL}/en/agriturismo/`,
    },
    appartamenti: {
      title: 'Holiday Apartments in Bolgheri, Tuscany | La Rondine Farmhouse',
      description:
        'Four self-catering apartments in a restored farmhouse between Bolgheri and Castagneto Carducci: one and two-bedroom units with kitchen, A/C and balcony.',
      canonical: `${SITE_URL}/en/appartamenti/`,
    },
    cantina: {
      title: 'Bolgheri DOC Wine Tasting at Our Farmhouse | La Rondine Winery',
      description:
        'Visit our cellar among the Bolgheri vineyards and taste the wines we produce. Stay + tasting package available for farmhouse guests.',
      canonical: `${SITE_URL}/en/cantina/`,
    },
    dintorni: {
      title: 'What to Do in Bolgheri: Beaches, Dog Beach and Spas | La Rondine',
      description:
        'Etruscan Coast beaches 6 km away, dog beaches, Cavallino Matto theme park and the Sassetta hot springs. Everything to do during your stay.',
      canonical: `${SITE_URL}/en/dintorni/`,
    },
    jolly: {
      title: 'Jolly: Wheelchair Accessible Apartment in Bolgheri | La Rondine',
      description:
        'One-bedroom apartment equipped for guests with disabilities, among the vineyards of Bolgheri. Full kitchen, A/C, free Wi-Fi, 6 km from the sea.',
      canonical: `${SITE_URL}/en/jolly/`,
    },
    coccinella: {
      title: 'Coccinella: One-Bedroom Apartment in Bolgheri | La Rondine',
      description:
        'One-bedroom apartment for 2-4 guests in our farmhouse among the Bolgheri vineyards. Full kitchen, A/C, Wi-Fi and linen included. 6 km from the sea.',
      canonical: `${SITE_URL}/en/coccinella/`,
    },
    farfalla: {
      title: 'Farfalla: Two-Bedroom Apartment with Balcony | La Rondine Bolgheri',
      description:
        'Two-bedroom apartment with a balcony over the Bolgheri vineyards. Full kitchen, A/C, Wi-Fi and linen included. Pet friendly, 6 km from the sea.',
      canonical: `${SITE_URL}/en/farfalla/`,
    },
    libellula: {
      title: 'Libellula: Two-Bedroom Apartment with Balcony | La Rondine Bolgheri',
      description:
        'Two-bedroom apartment overlooking the Bolgheri countryside. Full kitchen, A/C, free Wi-Fi. Ideal for families, 6 km from the sea.',
      canonical: `${SITE_URL}/en/libellula/`,
    },
    contatti: {
      title: 'Contact and How to Reach Us | La Rondine Farmhouse Bolgheri',
      description:
        'Loc. Campo al Noce, Bolgheri (LI), Tuscany. Phone, email and map to reach the farmhouse between Castagneto Carducci and Bolgheri.',
      canonical: `${SITE_URL}/en/contatti/`,
    },
  },
} as const satisfies Record<'it' | 'en', Record<string, PageSeo>>;

export type SeoLocale = keyof typeof pageSeo;
export type SeoPageKey = keyof typeof pageSeo.it;

export function getPageSeo(locale: SeoLocale, page: SeoPageKey): PageSeo {
  const data = pageSeo[locale][page];
  if (!data?.title?.trim() || !data?.description?.trim()) {
    throw new Error(
      `[SEO] Meta mancanti per locale="${locale}" page="${String(page)}". title e description sono obbligatori.`
    );
  }
  return data;
}

/** @deprecated Usare getPageSeo('it', page) */
export function getSeoData(page: SeoPageKey): PageSeo {
  return getPageSeo('it', page);
}

export function getSiteSeo() {
  return {
    name: SITE_NAME,
    url: SITE_URL,
    image: DEFAULT_OG_IMAGE,
  };
}

export function warnSeoLengths(locale: SeoLocale, page: SeoPageKey, seo: PageSeo): void {
  const titleBeforePipe = seo.title.includes('|')
    ? seo.title.slice(0, seo.title.lastIndexOf('|')).trimEnd()
    : seo.title;
  if (titleBeforePipe.length > 60) {
    console.warn(
      `[SEO] ${locale}/${String(page)}: title prima del | = ${titleBeforePipe.length} caratteri (consigliato ≤60)`
    );
  }
  const d = seo.description.length;
  if (d < 140 || d > 155) {
    console.warn(
      `[SEO] ${locale}/${String(page)}: description = ${d} caratteri (consigliato 140–155; testi brief mantenuti)`
    );
  }
}
