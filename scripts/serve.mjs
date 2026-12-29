// Shows the site at http://localhost:4173/ and rebuilds it whenever a page is loaded.
import { createServer } from 'node:http';
import { execFileSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('..', import.meta.url));
const port = Number(process.env.PORT) || 4173;
const address = `http://localhost:${port}/`;
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
};

const build = () =>
  execFileSync(process.execPath, [join(here, 'scripts/build.mjs')], { stdio: 'inherit', env: { ...process.env, SITE_URL: address } });

createServer(async (request, response) => {
  const path = normalize(decodeURIComponent(new URL(request.url, address).pathname));
  const file = path.endsWith('/') ? `${path}index.html` : path;
  if (file.endsWith('.html')) build();
  const send = async (name, status) => {
    const body = await readFile(join(here, 'dist', name));
    response.writeHead(status, { 'Content-Type': types[extname(name)] ?? 'application/octet-stream', 'Cache-Control': 'no-store' });
    response.end(body);
  };
  try {
    await send(file, 200);
  } catch {
    if (!extname(path) && !path.endsWith('/')) {
      response.writeHead(301, { Location: `${path}/` });
      response.end();
      return;
    }
    await send('404.html', 404);
  }
}).listen(port, () => console.log(`Open ${address}`));
