# Big Up! Solutions website

Marketing site for [bigupsolutions.com](https://bigupsolutions.com), built with [Astro](https://astro.build) as a static site.

## Environments

| Env  | URL                              | Git branch | `PUBLIC_SITE_ENV` |
|------|----------------------------------|------------|-------------------|
| Dev  | https://dev.bigupsolutions.com   | `dev`      | `dev`             |
| Prod | https://bigupsolutions.com       | `main`     | `prod`            |

Both are hosted on AWS Amplify Hosting (account 242088067567, us-east-1), with DNS in Route 53.

The dev build shows an orange "Development site" banner, sets `noindex`, and serves a `robots.txt` that blocks crawlers. Only the prod build emits a sitemap and canonical URLs.

Optional: set `PUBLIC_CONTACT_EMAIL` in the environment to show a mailto button in the Contact section.

## Local development

```sh
npm install
npm run dev                          # http://localhost:4321
PUBLIC_SITE_ENV=prod npm run build   # production build into dist/
```

`amplify.yml` holds the build settings Amplify uses.
