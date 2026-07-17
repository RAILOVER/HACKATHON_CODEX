// Minimal MCP server (vide) — aucun outil déclaré
// @modelcontextprotocol/sdk est listé dans package.json mais n'est pas importé ici
import http from 'http';

const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('MCP server (vide) — OK');
});

server.listen(PORT, () => {
  console.log(`MCP server listening on ${PORT}`);
});
