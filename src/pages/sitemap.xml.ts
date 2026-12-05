import type { APIRoute } from 'astro';

// The site's sitemap, at the conventional address /sitemap.xml.
// It lists every page in src/pages automatically, except the 404 page.
const pages = Object.keys(import.meta.glob('./**/*.astro'))
  .map((file) => file.replace(/^\.\//, '/').replace(/\.astro$/, '').replace(/\/index$/, '/'))
  .filter((path) => !path.includes('404') && !path.includes('['))
  .map((path) => (path.endsWith('/') ? path : `${path}/`))
  .sort();

export const GET: APIRoute = ({ site }) => {
  const urls = pages.map((path) => `<url><loc>${new URL(path, site)}</loc></url>`).join('');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
