// Tras `expo export -p web`: pone el título «Comodín» y Cloudflare Web Analytics en cada página.
// (Un app/+html.tsx propio hacía que Expo dejara de inyectar el bundle y la web quedaba en blanco.)
import fs from 'node:fs';
import path from 'node:path';
const BEACON = `<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "69216bca4b564ce9aeb4405eae1111f3"}'></script>`;
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
let n = 0;
for (const f of walk('dist').filter((f) => f.endsWith('.html'))) {
  let s = fs.readFileSync(f, 'utf8');
  if (!s.includes('cloudflareinsights')) s = s.replace('</head>', `${BEACON}</head>`);
  if (!/<title>[^<]+<\/title>/.test(s)) s = s.replace(/<title>\s*<\/title>/, '').replace('</head>', '<title>Comodín</title></head>');
  fs.writeFileSync(f, s); n++;
}
console.log(`web-postbuild: ${n} páginas`);
