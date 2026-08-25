import { access, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root=resolve('dist');
const template=await readFile(resolve(root,'index.html'),'utf8');
const origin=(process.env.VITE_SITE_URL||'https://calculahogar.d-ferlabra.workers.dev').replace(/\/$/,'');
const escape=(value='')=>value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
let serverBundle=resolve('dist-ssr','entry-server.js');
try{await access(serverBundle)}catch{
  const assetsDirectory=resolve('dist-ssr','assets');
  const files=await readdir(assetsDirectory);
  const hashedEntry=files.find(file=>/^entry-server-.*\.js$/.test(file));
  if(!hashedEntry)throw new Error('No se encontró la salida SSR necesaria para prerenderizar.');
  serverBundle=resolve(assetsDirectory,hashedEntry);
}
const {metadata,render,routes}=await import(pathToFileURL(serverBundle).href);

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
