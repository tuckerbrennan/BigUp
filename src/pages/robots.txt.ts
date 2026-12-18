import type { APIRoute } from 'astro';

export const GET: APIRoute = () => {
  const isProd = import.meta.env.PUBLIC_SITE_ENV === 'prod';
  const body = isProd
    ? 'User-agent: *\nAllow: /\nSitemap: https://bigupsolutions.com/sitemap-index.xml\n'
    : 'User-agent: *\nDisallow: /\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain' } });
};
