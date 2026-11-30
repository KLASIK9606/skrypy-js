const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('Welcome to Express!');
});


const PORT = 3000;
app.listen(PORT, () => {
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
