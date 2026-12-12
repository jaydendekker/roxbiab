import type { APIRoute } from 'astro';

// Testversie (npm run build:test): alles afsluiten voor zoekmachines.
const testversie = process.env.TESTSITE === '1';

export const GET: APIRoute = ({ site }) =>
  new Response(
    testversie
      ? 'User-agent: *\nDisallow: /\n'
      : `User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap.xml', site).href}\n`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
