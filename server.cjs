const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const works = require('./data/works.json');
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.jpg':'image/jpeg','.svg':'image/svg+xml','.json':'application/json'};
const roomPhotos = ['wohnzimmer','wohnzimmer-detail','wohnzimmer-sofaecke','wohnzimmer-essplatz','wohnzimmer-kommode','wohnzimmer-gegenblick', ...Array.from({length: 7}, (_, index) => `kueche-${index + 1}`)];
const allowed = new Set(['/index.html','/styles.css','/script.js','/data/works.json','/assets/grundriss-clean.svg','/assets/flur-1.jpg','/assets/flur-2.jpg', ...roomPhotos.map(name => `/assets/${name}.jpg`), ...works.map(w => w.image)]);
const port = Number(process.env.PORT || 4173);
const host = process.env.GALLERY_HOST || '127.0.0.1';
http.createServer((req,res) => {
  const route = req.url.split('?')[0];
  const slug = /^\/(?:qr|werke)\/([a-z0-9-]+)\/?$/.exec(route)?.[1];
  if (slug && works.some(w => w.slug === slug)) {
    res.writeHead(302, {Location:'/#werk-' + slug}).end(); return;
  }
  const file = route === '/' ? '/index.html' : route;
  if (!allowed.has(file)) { res.writeHead(404).end(); return; }
  fs.readFile(path.join(__dirname,file), (error, data) => {
    if (error) { res.writeHead(404).end(); return; }
    res.writeHead(200, {'Content-Type':types[path.extname(file)], 'X-Content-Type-Options':'nosniff'}).end(data);
  });
}).listen(port, host, () => console.log(`Living Gallery: http://${host}:${port}`));