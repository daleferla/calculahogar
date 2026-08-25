import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { metadata, render, routes } from '../dist-ssr/entry-server.js';

const root=resolve('dist');
const template=await readFile(resolve(root,'index.html'),'utf8');
const origin=(process.env.VITE_SITE_URL||'https://calculahogar.pages.dev').replace(/\/$/,'');
const escape=(value='')=>value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');

for(const route of routes){
  const meta=metadata(route);
  const canonical=`${origin}${route==='/'?'':route}`;
  const head=[
    `<title>${escape(meta.title)}</title>`,
    `<meta name="description" content="${escape(meta.description)}">`,
    `<link rel="canonical" href="${canonical}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:title" content="${escape(meta.title)}">`,
    `<meta property="og:description" content="${escape(meta.description)}">`,
    `<meta property="og:url" content="${canonical}">`,
    `<meta property="og:image" content="${origin}/og.png">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${escape(meta.title)}">`,
    `<meta name="twitter:description" content="${escape(meta.description)}">`,
    `<meta name="twitter:image" content="${origin}/og.png">`,
    meta.schema?`<script type="application/ld+json">${JSON.stringify(meta.schema).replaceAll('<','\\u003c')}</script>`:''
  ].join('');
  const page=template
    .replace(/<title>.*?<\/title>/,head)
    .replace('<div id="root"></div>',`<div id="root">${render(route)}</div>`);
  const file=route==='/'?resolve(root,'index.html'):resolve(root,route.slice(1),'index.html');
  await mkdir(dirname(file),{recursive:true});
  await writeFile(file,page);
}

await writeFile(resolve(root,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map(route=>`  <url><loc>${origin}${route==='/'?'':route}</loc></url>`).join('\n')}\n</urlset>\n`);
await writeFile(resolve(root,'robots.txt'),`User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
await rm(resolve('dist-ssr'),{recursive:true,force:true});
