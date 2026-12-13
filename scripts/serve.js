// Servidor estático mínimo, sem dependências, usado pelos testes (npm test).
// Serve apenas arquivos dentro da pasta raiz do projeto.
const http = require('http');
const fs = require('fs');
const path = require('path');

const raiz = path.resolve(__dirname, '..');
const porta = Number(process.env.PORT) || 8000;

const tipos = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

http.createServer((req, res) => {
  let caminho = decodeURIComponent(req.url.split('?')[0]);
  if (caminho === '/') caminho = '/index.html';
  const arquivo = path.resolve(raiz, '.' + caminho);

  // Bloqueia qualquer tentativa de sair da pasta do projeto (../)
  if (arquivo !== raiz && !arquivo.startsWith(raiz + path.sep)) {
    res.writeHead(403);
    res.end('Proibido');
    return;
  }

  fs.readFile(arquivo, (erro, dados) => {
    if (erro) {
      res.writeHead(404);
      res.end('Não encontrado');
      return;
    }
    res.writeHead(200, {'Content-Type': tipos[path.extname(arquivo)] || 'application/octet-stream'});
    res.end(dados);
  });
}).listen(porta, () => console.log(`Servindo ${raiz} em http://localhost:${porta}`));
