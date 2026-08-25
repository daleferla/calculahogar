# CalculaHogar

Portal SEO-first de calculadoras para hogar, construcción y remodelación.

## Desarrollo

```bash
npm ci
npm run dev
```

## Verificación

```bash
npm test
npm run build
```

El build genera HTML estático para la portada, 20 calculadoras, 7 guías y las categorías principales. También genera `sitemap.xml`, `robots.txt`, canonical, Open Graph y datos estructurados.

## Publicación gratuita en Cloudflare Pages

- Build command: `npm run build`
- Output directory: `dist`
- Environment variable: `VITE_SITE_URL=https://calculahogar.d-ferlabra.workers.dev`
- Node version: `22.12.0` o superior

Cuando se conecte un dominio propio, cambia `VITE_SITE_URL` por el origen definitivo y vuelve a desplegar para regenerar canonical y sitemap.
