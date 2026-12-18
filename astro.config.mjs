import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const isProd = process.env.PUBLIC_SITE_ENV === 'prod';

export default defineConfig({
  site: isProd ? 'https://bigupsolutions.com' : 'https://dev.bigupsolutions.com',
  integrations: isProd ? [sitemap()] : [],
});
