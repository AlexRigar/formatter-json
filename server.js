// Servidor estático mínimo sin dependencias.
// Acepta --port y --host desde la línea de comandos.
const http = require('http');
const fs = require('fs');
const path = require('path');

function getArg(name, fallback) {
  const i = process.argv.indexOf(name);
  return i !== -1 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
}

const preferredPort = parseInt(getArg('--port', process.env.PORT || '7100'), 10);
const host = getArg('--host', '127.0.0.1');

const mime = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon'
};

const server = http.createServer((req, res) => {
  let filePath = path.join(__dirname, decodeURIComponent(req.url.split('?')[0]));
  if (filePath.endsWith(path.sep)) filePath = path.join(filePath, 'index.html');
  if (!filePath.startsWith(__dirname)) { res.writeHead(403); res.end(); return; }
  fs.readFile(filePath, (err, data) => {
    if (err) { res.writeHead(404); res.end('Not found'); return; }
    res.writeHead(200, { 'Content-Type': mime[path.extname(filePath)] || 'application/octet-stream' });
    res.end(data);
  });
});

// Si el puerto está ocupado, intenta con el siguiente (hasta 20 intentos).
function listen(port, attemptsLeft) {
  server.once('error', (err) => {
    if (err.code === 'EADDRINUSE' && attemptsLeft > 0) {
      console.log(`Puerto ${port} ocupado, probando con ${port + 1}…`);
      listen(port + 1, attemptsLeft - 1);
    } else {
      console.error(`No se pudo iniciar el servidor: ${err.message}`);
      process.exit(1);
    }
  });
  server.listen(port, host, () => {
    console.log(`JSON Formatter listo en http://${host}:${port}/`);
  });
}

listen(preferredPort, 20);
