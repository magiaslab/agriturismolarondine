/** @type {import("astro-i18next").AstroI18nextConfig} */
export default {
  defaultLocale: "it",
  locales: ["it", "en"],
  resourcesBasePath: "locales",
  i18next: {
    debug: false,
    initImmediate: false,
  },
  i18nextPlugins: { fsBackend: "i18next-fs-backend" },
  i18nextServer: {
    debug: false,
    initImmediate: false,
  },
  i18nextServerPlugins: { fsBackend: "i18next-fs-backend" },
};
