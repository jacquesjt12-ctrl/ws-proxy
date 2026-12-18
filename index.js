const http = require('http');
const WebSocket = require('ws');

const TARGET_SERVER = 'ws://ffffff.falixsrv.me';
const PORT = process.env.PORT || 10000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('WebSocket Proxy Active');
});

const wss = new WebSocket.Server({ server });

wss.on('connection', (clientWs) => {
  const targetWs = new WebSocket(TARGET_SERVER);

  clientWs.on('message', (data, isBinary) => {
    if (targetWs.readyState === WebSocket.OPEN) {
      targetWs.send(data, { binary: isBinary });
    }
  });

  targetWs.on('message', (data, isBinary) => {
    if (clientWs.readyState === WebSocket.OPEN) {
      clientWs.send(data, { binary: isBinary });
    }
  });

  clientWs.on('close', () => targetWs.close());
  targetWs.on('close', () => clientWs.close());
  clientWs.on('error', () => targetWs.close());
  targetWs.on('error', () => clientWs.close());
});

server.listen(PORT, () => {
  console.log(`Proxy listening on port ${PORT}`);
});
