#!/usr/bin/env python3
"""Build the Cloudflare `execute` payload (deploy-work/deploy.js) that uploads site/ to the approved Worker.
Files are embedded as binary data modules (text gzip'd) because the assets-upload route is unavailable via MCP."""
import gzip, base64, json, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = os.path.join(ROOT, 'site'); OUT = os.path.join(ROOT, 'deploy-work')
NAME = open(os.path.join(OUT, 'name.txt')).read().strip()
CT = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
      '.json': 'application/json; charset=utf-8', '.md': 'text/plain; charset=utf-8', '.txt': 'text/plain; charset=utf-8',
      '.webmanifest': 'application/manifest+json; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2'}
TEXT = {'.html', '.js', '.css', '.json', '.md', '.txt', '.webmanifest'}
files = []
for d, _, fs in os.walk(SITE):
    for f in fs:
        if f.startswith('_'): continue  # _headers is not used by the Worker
        p = os.path.join(d, f); files.append('/' + os.path.relpath(p, SITE).replace(os.sep, '/'))
files.sort()
M = {}; R = []
for i, url in enumerate(files):
    ext = os.path.splitext(url)[1].lower(); raw = open(SITE + url, 'rb').read(); gz = ext in TEXT
    data = gzip.compress(raw, 9, mtime=0) if gz else raw
    M[f'm{i}.bin'] = base64.b64encode(data).decode()
    R.append(f'  {json.dumps(url)}: {{d:m{i},ct:{json.dumps(CT[ext])},gz:{str(gz).lower()},cc:{json.dumps("no-cache" if gz else "public, max-age=3600")}}}')
W = ''.join(f"import m{i} from './m{i}.bin';\n" for i in range(len(files)))
W += 'const R = {\n' + ',\n'.join(R) + '\n};\n'
W += """const H = {'X-Robots-Tag':'noindex, nofollow','Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff'};
export default { async fetch(req) {
  let p = new URL(req.url).pathname; if (p === '/') p = '/index.html';
  const r = R[p];
  if (!r || (req.method !== 'GET' && req.method !== 'HEAD')) return new Response('Not found', {status: 404, headers: H});
  const h = Object.assign({'Content-Type': r.ct, 'Cache-Control': r.cc}, H); if (r.gz) h['Content-Encoding'] = 'gzip';
  return new Response(req.method === 'HEAD' ? null : r.d, {headers: h, encodeBody: r.gz ? 'manual' : 'automatic'});
} };
"""
js = 'async () => { const NAME=%s; const M=%s; const W=%s;\n' % (json.dumps(NAME), json.dumps(M), json.dumps(W))
js += """const form=new FormData();
form.append('metadata',new Blob([JSON.stringify({main_module:'worker.js',compatibility_date:'2025-01-01'})],{type:'application/json'}));
form.append('worker.js',new Blob([W],{type:'application/javascript+module'}),'worker.js');
for (const [k,v] of Object.entries(M)) { const bin=Uint8Array.from(atob(v),c=>c.charCodeAt(0)); form.append(k,new Blob([bin],{type:'application/octet-stream'}),k); }
const put=await cloudflare.request({method:'PUT',path:`/accounts/${accountId}/workers/scripts/${NAME}`,body:form});
const sub=await cloudflare.request({method:'POST',path:`/accounts/${accountId}/workers/scripts/${NAME}/subdomain`,body:{enabled:true,previews_enabled:false}});
return {put:put.success, sub:sub.result, url:`https://${NAME}.archive-arbe-r.workers.dev`}; }
"""
open(os.path.join(OUT, 'deploy.js'), 'w').write(js)
print(len(files), 'files', len(js), 'bytes payload', file=sys.stderr)
