import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.svg': 'image/svg+xml; charset=utf-8',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
};

function getMimeType(path) {
  const ext = path.slice(path.lastIndexOf('.')).toLowerCase();
  return MIME_TYPES[ext] || 'application/octet-stream';
}

function safeJoin(root, requestedPath) {
  const resolvedRoot = resolve(root);
  const requested = resolve(resolvedRoot, requestedPath);
  if (!requested.startsWith(resolvedRoot + sep) && requested !== resolvedRoot) {
    return null;
  }
  return requested;
}

function pagina404() {
  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>No encontrado</title>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 480px; margin: 80px auto; padding: 24px; text-align: center; }
    h1 { font-size: 2rem; margin-bottom: 16px; }
    p { color: #6e6e73; line-height: 1.6; }
    a { color: #0066cc; }
  </style>
</head>
<body>
  <h1>Página no encontrada</h1>
  <p>Lo sentimos, no existe la página que buscas.</p>
  <p><a href="/">Volver al inicio</a></p>
</body>
</html>`;
}

export function crearServidor(raiz = 'public') {
  const root = resolve(raiz);

  return createServer(async (req, res) => {
    const { method, url } = req;

    if (method !== 'GET' && method !== 'HEAD') {
      res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8', Allow: 'GET, HEAD' });
      if (method !== 'HEAD') res.end('Método no permitido');
      else res.end();
      return;
    }

    const pathname = new URL(url, 'http://localhost').pathname;
    let filePath = pathname === '/' ? '/index.html' : pathname;
    try {
      filePath = decodeURIComponent(filePath);
    } catch (_) {
      res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
      if (method !== 'HEAD') res.end('URL mal formada');
      else res.end();
      return;
    }

    const safePath = safeJoin(root, filePath.slice(1));
    if (!safePath) {
      res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
      if (method !== 'HEAD') res.end('Prohibido');
      else res.end();
      return;
    }

    try {
      const content = await readFile(safePath);
      const mime = getMimeType(safePath);
      res.writeHead(200, { 'Content-Type': mime });
      if (method !== 'HEAD') res.end(content);
      else res.end();
    } catch (err) {
      if (err.code === 'ENOENT' || err.code === 'EISDIR') {
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        if (method !== 'HEAD') res.end(pagina404());
        else res.end();
      } else {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        if (method !== 'HEAD') res.end('Error interno');
        else res.end();
      }
    }
  });
}

const servidor = crearServidor();

const esModuloPrincipal = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (esModuloPrincipal) {
  const PORT = process.env.PORT || 3000;
  servidor.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
  });
}

export { servidor };