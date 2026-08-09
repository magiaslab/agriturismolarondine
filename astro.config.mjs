import { defineConfig } from 'astro/config';
import robotsTxt from "astro-robots-txt";
import sitemap from "astro-sitemap";
import icon from "astro-icon";
import react from "@astrojs/react";

// https://astro.build/config
export default defineConfig({
  site: 'https://agriturismolarondine.it',
  // Mantieni lo spazio tra elementi inline come in Astro 5/6 (HTML-aware)
  compressHTML: true,
  integrations: [
    robotsTxt(),
    sitemap(),
    icon(),
    react(),
  ],
  image: {
    domains: ["res.cloudinary.com"],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '/magiaslabcdn/**',
      },
    ],
  },
  vite: {
    ssr: {
      noExternal: ['@astrojs/react']
    }
  }
});
