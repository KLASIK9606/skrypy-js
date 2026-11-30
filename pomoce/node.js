const http = require('http');

const server = http.createServer((req, res) => {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain');
    res.end('Hello, World!');   // ZAMIANA res.send → res.end
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

function obliczPi(liczbaProb) {
  let wKole = 0;

  for (let i = 0; i < liczbaProb; i++) {
    const x = Math.random();
    const y = Math.random();

    // Sprawdzamy, czy punkt (x, y) znajduje się w ćwiartce koła
    if (x * x + y * y <= 1) {
      wKole++;
    }
  }

  // Pole koła / Pole kwadratu = pi / 4
  return 4 * (wKole / liczbaProb);
}

// Przykład użycia dla 1 000 000 prób:
console.log(obliczPi(1000000)); 
