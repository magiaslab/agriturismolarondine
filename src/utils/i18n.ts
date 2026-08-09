import i18next from 'i18next';
import it from '../../public/locales/it/translation.json';
import en from '../../public/locales/en/translation.json';

const itData = ((it as { default?: typeof it }).default ?? it) as Record<string, unknown>;
const enData = ((en as { default?: typeof en }).default ?? en) as Record<string, unknown>;

let ready: Promise<void> | null = null;

function boot() {
  if (!ready) {
    ready = i18next
      .init({
        lng: 'it',
        fallbackLng: 'it',
        supportedLngs: ['it', 'en'],
        defaultNS: 'translation',
        ns: ['translation'],
        initImmediate: false,
        resources: {
          it: { translation: itData },
          en: { translation: enData },
        },
      })
      .then(() => undefined);
  }
  return ready;
}

/** Inizializza i18next con risorse inline e imposta la lingua della pagina. */
export async function ensureI18n(lang: 'it' | 'en') {
  await boot();
  await i18next.changeLanguage(lang);
}
