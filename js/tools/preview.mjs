import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const types = { html: 'text/html', css: 'text/css', js: 'text/javascript' };
const root = new URL('../', import.meta.url);
const port = Number(process.env.WORLDVIEW_PREVIEW_PORT || 8080);
const prefix = '/historical-worldview-test/';
const server = createServer(async (request, response) => {
  const url = new URL(request.url, 'http://localhost');
  const path = url.pathname.startsWith(prefix) ? url.pathname.slice(prefix.length) : null;
  const file = path === '' ? 'index.html' : path;
  if (!file || !/^(?:[a-z]+\.html|css\/[a-z]+\.css|js\/[a-z]+\.js)$/.test(file)) {
    response.writeHead(404).end('Not found');
    return;
  }
  try {
    const body = await readFile(new URL(file, root));
    response.writeHead(200, { 'Content-Type': types[file.split('.').pop()] + '; charset=utf-8' }).end(body);
  } catch {
    response.writeHead(404).end('Not found');
  }
});
server.listen(port, '127.0.0.1', () => console.log('http://127.0.0.1:' + server.address().port + prefix));
