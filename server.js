const osc = require('osc');
const WebSocket = require('ws');
const http = require('http');
const fs = require('fs');
const path = require('path');

const HTTP_PORT = 8080;
const WS_PORT = 8081;

// Create HTTP server to serve the HTML file
const httpServer = http.createServer((req, res) => {
  if (req.url === '/' || req.url === '/index.html') {
    fs.readFile(path.join(__dirname, 'index.html'), (err, data) => {
      if (err) {
        res.writeHead(500);
        res.end('Error loading index.html');
        return;
      }
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(data);
    });
  } else {
    res.writeHead(404);
    res.end('Not found');
  }
});

httpServer.listen(HTTP_PORT, () => {
  console.log(`HTTP server running at http://localhost:${HTTP_PORT}`);
  console.log(`Access from iPad using: http://<your-computer-ip>:${HTTP_PORT}`);
});

// Create WebSocket server
const wss = new WebSocket.Server({ port: WS_PORT });

console.log(`WebSocket server running on port ${WS_PORT}`);

// Handle WebSocket connections
wss.on('connection', (ws) => {
  console.log('Client connected');

  let udpPort = null;

  ws.on('message', (message) => {
    try {
      const data = JSON.parse(message);

      if (data.type === 'config') {
        // Configure or reconfigure UDP port
        if (udpPort) {
          udpPort.close();
        }

        udpPort = new osc.UDPPort({
          localAddress: '0.0.0.0',
          localPort: 0,
          remoteAddress: data.address || '127.0.0.1',
          remotePort: data.port || 9000,
          metadata: true
        });

        udpPort.open();
        console.log(`OSC configured to send to ${data.address || '127.0.0.1'}:${data.port || 9000}`);
        ws.send(JSON.stringify({ type: 'status', message: 'OSC configured' }));

      } else if (data.type === 'osc') {
        // Send OSC message
        if (!udpPort) {
          ws.send(JSON.stringify({ type: 'error', message: 'OSC not configured' }));
          return;
        }

        udpPort.send({
          address: data.address,
          args: data.args || []
        });

        console.log(`Sent OSC: ${data.address}`, data.args);
        ws.send(JSON.stringify({ type: 'status', message: 'Message sent' }));
      }
    } catch (err) {
      console.error('Error handling message:', err);
      ws.send(JSON.stringify({ type: 'error', message: err.message }));
    }
  });

  ws.on('close', () => {
    console.log('Client disconnected');
    if (udpPort) {
      udpPort.close();
    }
  });
});
