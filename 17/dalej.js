const express = require('express');
const mysql = require('mysql2/promise');
const app = express();

app.use(express.json());

async function uruchomSerwer() {
    const db = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: '',
        database: 'osoby'
    });
    console.log('Polaczono z baza danych!');

    
    app.get('/', (req, res) => {
        res.sendFile(__dirname + '/index.html');
    });

   
    app.post('/dodaj', async (req, res) => {
        const { nazwa, plik, kategoria, czyNowy, styl, cena, opis } = req.body;
        
        await db.execute(
            "INSERT INTO meble (nazwa, plik, kategoria, czyNowy, styl, cena, opis) VALUES (?, ?, ?, ?, ?, ?, ?)",
            [nazwa, plik, kategoria, czyNowy, styl, cena, opis]
        );
        
        res.send('Zapisano mebel w bazie!');
    });

    // 4. Pobieranie wszystkich mebli z bazy
    app.get('/meble', async (req, res) => {
        const [wiersze] = await db.execute("SELECT * FROM meble");
        res.json(wiersze);
    });

    // 5. Start serwera
    app.listen(3000, () => {
        console.log('Serwer dziala na http://localhost:3000');
    });
}

uruchomSerwer();