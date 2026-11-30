const express = require('express');
const fs = require('fs');   
const app = express();

const surowyTekst = fs.readFileSync('data.json', 'utf-8');
const dane = JSON.parse(surowyTekst);

app.get('/name', (req, res) => {
    res.send(dane.name);
});

app.get('/surname', (req, res) => {
    res.send(dane.surname);
});

app.get('/address', (req, res) => {
    res.send(dane.address);
});

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

