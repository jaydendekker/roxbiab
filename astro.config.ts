import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import type { AstroIntegration } from 'astro';
import tailwindcss from '@tailwindcss/vite';
import { salon } from './src/data/salon';

// Het webadres komt uit src/data/salon.ts. Zolang dat leeg is, gebruikt de
// build een tijdelijk adres, zodat alles wel gebouwd kan worden.
const TIJDELIJK = 'https://domeinnaam-invullen.example';
const site = (salon.website || TIJDELIJK).replace(/\/$/, '');
if (!salon.website) {
  console.warn(
    '\n[LET OP] Het webadres ontbreekt. Vul "website" in src/data/salon.ts in voordat je publiceert.\n' +
      '         Tot die tijd staat in sitemap, canonical en JSON-LD: ' + TIJDELIJK + '\n',
  );
}

/** Schrijft na elke build dist/sitemap.xml met alle pagina's. */
function sitemapXml(): AstroIntegration {
  return {
    name: 'sitemap-xml',
    hooks: {
      'astro:build:done': async ({ dir, pages }) => {
        const vandaag = new Date().toISOString().slice(0, 10);
        const urls = pages
          .map((p) => '/' + p.pathname)
          .filter((pad) => !pad.startsWith('/404'))
          .sort()
          .map((pad) => `  <url><loc>${site}${pad}</loc><lastmod>${vandaag}</lastmod></url>`);
        const xml =
          '<?xml version="1.0" encoding="UTF-8"?>\n' +
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
          urls.join('\n') +
          '\n</urlset>\n';
        await writeFile(fileURLToPath(new URL('sitemap.xml', dir)), xml);
      },
    },
  };
}

export default defineConfig({
  site,
  trailingSlash: 'always',
  integrations: [sitemapXml()],
  vite: { plugins: [tailwindcss()] },
  build: { inlineStylesheets: 'always' },
  // Niet samenpersen: anders verdwijnen spaties tussen tekst en links.
  compressHTML: false,
  // 127.0.0.1 in plaats van localhost: op 'localhost' laadt de boekwidget van Salonized niet.
  server: { host: '127.0.0.1', port: 4321 },
  devToolbar: { enabled: false },
});
