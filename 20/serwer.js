const express = require('express');
const mysql = require('mysql2/promise');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { z } = require('zod');

const app = express();
const SECRET = 'to-jest-sekret-tylko-do-cwiczen-lokalnych-12345';
const db = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',               // Zmień, jeżeli MySQL ma hasło.
  database: 'moje_zgloszenia'
});
app.use(express.json());
app.use(express.static(__dirname));//Express udostępnia przeglądarce pliki znajdujące się w katalogu, w którym zapisany jest plik server.js.
const loginSchema = z.object({   //Biblioteka Zod – walidacja danych od klienta
  email: z.string().email(),
  password: z.string().min(1)
});

app.post('/api/login', async (req, res) => {
  const checked = loginSchema.safeParse(req.body);
  if (!checked.success) return res.status(400).json({ error: 'Niepoprawne dane logowania' });
  try {
    const { email, password } = checked.data; //to samo co: const email = checked.data.email; const password = checked.data.password;
    const [rows] = await db.execute(
      'SELECT id, name, password_hash FROM users WHERE email = ?',
      [email]
    );
    const user = rows[0];  //tablica z rekordem z bazy
    if (!user || !(await bcrypt.compare(password, user.password_hash))) {  //porównuje hasło wpisane w formularzu z zapisanym w baziwe
      return res.status(401).json({ error: 'Błędny e-mail lub hasło' });
    }
    const token = jwt.sign({ id: user.id }, SECRET, { expiresIn: '1h' }); //Tworzenie tokenu z wykorzystaniem SECRETU
    res.json({ token, name: user.name });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Błąd serwera lub połączenia z bazą' });
  }
});

app.get('/api/tickets', async (req, res) => {
  const authorization = req.headers.authorization ;       // Pobiera z nagłówka authorization
  const token = authorization.startsWith('Bearer ') ? authorization.slice(7) :''; //pobiera token po słowie Bearer
  let user;
  try {
    user = jwt.verify(token, SECRET); //do weryfikacji służy secret który był wykorzystany do tworzenia tokenu
  } catch {
    return res.status(401).json({ error: 'Brak lub nieważny token' });
  }
  try {
    const [rows] = await db.execute(
      'SELECT title, description FROM tickets WHERE user_id = ?',
      [user.id]
    );
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Błąd odczytu zgłoszeń' });
  }
});

app.post('/api/register', async (req, res) => {
  const { email, password } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    await db.execute(
      'INSERT INTO users (email, password_hash) VALUES (?, ?)',
      [email, hashedPassword]
    );
    res.json({ message: 'Użytkownik zarejestrowany pomyślnie' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Błąd serwera lub połączenia z bazą' });
  }
});

app.post('/api/tickets', async (req, res) => {
  const authorization = req.headers.authorization;
  const token = authorization.startsWith('Bearer ') ? authorization.slice(7) : '';
  let user;
  try {
    user = jwt.verify(token, SECRET);
  } catch {
    return res.status(401).json({ error: 'Brak lub nieważny token' });
  }
  const { title, description } = req.body;
  try {
    await db.execute(
      'INSERT INTO tickets (user_id, title, description) VALUES (?, ?, ?)',
      [user.id, title, description]
    );
    res.json({ message: 'Zgłoszenie utworzone pomyślnie' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Błąd serwera lub połączenia z bazą' });
  }
});

app.listen(3000, () => console.log('Otwórz http://localhost:3000'));
