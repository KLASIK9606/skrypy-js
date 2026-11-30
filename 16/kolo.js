const express = require('express');
const app = express();

function obliczPi(proby) {
  let trafienia = 0;

  for (let i = 0; i < proby; i++) {
    const x = Math.random();
    const y = Math.random();

    if (x * x + y * y <= 1) {
      trafienia++;
    }
  }

  return (4 * trafienia) / proby;
}

app.get('/pi', (req, res) => {
  const pi = obliczPi(1000000);
  res.json({ pi });
});

app.listen(3000, () => {
  console.log('Serwer działa: http://localhost:3000/pi');
});