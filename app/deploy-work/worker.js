import m0 from './m0.bin';
import m1 from './m1.bin';
import m2 from './m2.bin';
import m3 from './m3.bin';
import m4 from './m4.bin';
import m5 from './m5.bin';
import m6 from './m6.bin';
import m7 from './m7.bin';
import m8 from './m8.bin';
import m9 from './m9.bin';
import m10 from './m10.bin';
import m11 from './m11.bin';
import m12 from './m12.bin';
import m13 from './m13.bin';
import m14 from './m14.bin';
import m15 from './m15.bin';
import m16 from './m16.bin';
import m17 from './m17.bin';
import m18 from './m18.bin';
import m19 from './m19.bin';
import m20 from './m20.bin';
import m21 from './m21.bin';
import m22 from './m22.bin';
import m23 from './m23.bin';
import m24 from './m24.bin';
import m25 from './m25.bin';
import m26 from './m26.bin';
import m27 from './m27.bin';
import m28 from './m28.bin';
import m29 from './m29.bin';
import m30 from './m30.bin';
import m31 from './m31.bin';
const R = {
  "/NOTICE.md": {d:m0,ct:"text/plain; charset=utf-8",gz:true,cc:"no-cache"},
  "/app.js": {d:m1,ct:"text/javascript; charset=utf-8",gz:true,cc:"no-cache"},
  "/apple-touch-icon.png": {d:m2,ct:"image/png",gz:false,cc:"public, max-age=3600"},
  "/icon-192.png": {d:m3,ct:"image/png",gz:false,cc:"public, max-age=3600"},
  "/icon-512.png": {d:m4,ct:"image/png",gz:false,cc:"public, max-age=3600"},
  "/index.html": {d:m5,ct:"text/html; charset=utf-8",gz:true,cc:"no-cache"},
  "/manifest.webmanifest": {d:m6,ct:"application/manifest+json; charset=utf-8",gz:true,cc:"no-cache"},
  "/robots.txt": {d:m7,ct:"text/plain; charset=utf-8",gz:true,cc:"no-cache"},
  "/styles.css": {d:m8,ct:"text/css; charset=utf-8",gz:true,cc:"no-cache"},
  "/data/kb-data.js": {d:m9,ct:"text/javascript; charset=utf-8",gz:true,cc:"no-cache"},
  "/fonts/LICENSE.txt": {d:m10,ct:"text/plain; charset=utf-8",gz:true,cc:"no-cache"},
  "/fonts/PretendardVariable.woff2": {d:m11,ct:"font/woff2",gz:false,cc:"public, max-age=3600"},
  "/img/f-back-msk.jpg": {d:m12,ct:"image/jpeg",gz:false,cc:"public, max-age=3600"},
  "/img/f-back-skin.jpg": {d:m13,ct:"image/jpeg",gz:false,cc:"public, max-age=3600"},
  "/img/f-front-msk.jpg": {d:m14,ct:"image/jpeg",gz:false,cc:"public, max-age=3600"},
  "/img/f-front-organ.jpg": {d:m15,ct:"image/jpeg",gz:false,cc:"public, max-age=3600"},
  "/img/f-front-skin.jpg": {d:m16,ct:"image/jpeg",gz:false,cc:"public, max-age=3600"},
  "/img/m-back-msk.jpg": {d:m17,ct:"image/jpeg",gz:false,cc:"public, max-age=3600"},
  "/img/m-back-skin.jpg": {d:m18,ct:"image/jpeg",gz:false,cc:"public, max-age=3600"},
  "/img/m-front-msk.jpg": {d:m19,ct:"image/jpeg",gz:false,cc:"public, max-age=3600"},
  "/img/m-front-organ.jpg": {d:m20,ct:"image/jpeg",gz:false,cc:"public, max-age=3600"},
  "/img/m-front-skin.jpg": {d:m21,ct:"image/jpeg",gz:false,cc:"public, max-age=3600"},
  "/img/th-f-back-msk.jpg": {d:m22,ct:"image/jpeg",gz:false,cc:"public, max-age=3600"},
  "/img/th-f-back-skin.jpg": {d:m23,ct:"image/jpeg",gz:false,cc:"public, max-age=3600"},
  "/img/th-f-front-msk.jpg": {d:m24,ct:"image/jpeg",gz:false,cc:"public, max-age=3600"},
  "/img/th-f-front-organ.jpg": {d:m25,ct:"image/jpeg",gz:false,cc:"public, max-age=3600"},
  "/img/th-f-front-skin.jpg": {d:m26,ct:"image/jpeg",gz:false,cc:"public, max-age=3600"},
  "/img/th-m-back-msk.jpg": {d:m27,ct:"image/jpeg",gz:false,cc:"public, max-age=3600"},
  "/img/th-m-back-skin.jpg": {d:m28,ct:"image/jpeg",gz:false,cc:"public, max-age=3600"},
  "/img/th-m-front-msk.jpg": {d:m29,ct:"image/jpeg",gz:false,cc:"public, max-age=3600"},
  "/img/th-m-front-organ.jpg": {d:m30,ct:"image/jpeg",gz:false,cc:"public, max-age=3600"},
  "/img/th-m-front-skin.jpg": {d:m31,ct:"image/jpeg",gz:false,cc:"public, max-age=3600"}
};
const H = {'X-Robots-Tag':'noindex, nofollow','Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff'};
export default { async fetch(req) {
  let p = new URL(req.url).pathname; if (p === '/') p = '/index.html';
  const r = R[p];
  if (!r || (req.method !== 'GET' && req.method !== 'HEAD')) return new Response('Not found', {status: 404, headers: H});
  const h = Object.assign({'Content-Type': r.ct, 'Cache-Control': r.cc}, H); if (r.gz) h['Content-Encoding'] = 'gzip';
  return new Response(req.method === 'HEAD' ? null : r.d, {headers: h});
} };
