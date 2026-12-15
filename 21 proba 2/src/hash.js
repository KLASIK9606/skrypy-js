import express from 'express';
import bcrypt from 'bcrypt';

const app = express();

// Middleware wymagane do odczytu JSON-a wysyłanego z klienta (np. przez fetch/axios)
app.use(express.json());

const SALT_ROUNDS = 12;

// ============================================================================
// ENDPOINT 1: REJESTRACJA (Odbiór danych z klienta -> Haszowanie -> Zapis do DB)
// ============================================================================
app.post('/api/register', async (req, res) => {
  try {
    // 1. MIEJSCE POBIERANIA DANYCH Z KLIENTA
    // Zakładamy, że frontend wysyła JSON: { "email": "...", "password": "..." }
    const { email, password } = req.body;

    // Podstawowa walidacja (w produkcji użyj np. biblioteki Zod lub Joi)
    if (!email || !password || password.length < 8) {
      return res.status(400).json({ error: 'Podaj poprawny email i hasło (min. 8 znaków).' });
    }

    // 2. HASZOWANIE HASŁA
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    // 3. MIEJSCE NA ZAPISANIE W BAZIE DANYCH
    // Tutaj wstawiasz zapytanie do swojej bazy (PostgreSQL, MongoDB, Prisma, itp.).
    // Zapisujesz 'email' oraz 'hashedPassword' (NIGDY zwykłe 'password').
    //
    // Przykład dla Prisma:
    // const newUser = await prisma.user.create({
    //   data: { email: email, passwordHash: hashedPassword }
    // });
    //
    // Przykład dla czystego SQL (pg / mysql2):
    // await db.query('INSERT INTO users (email, password_hash) VALUES ($1, $2)', [email, hashedPassword]);

    console.log(`[DB MOCK] Zapisano użytkownika: ${email} z haszem: ${hashedPassword}`);

    return res.status(201).json({ message: 'Konto zostało utworzone.' });
  } catch (error) {
    // Uwaga: Tutaj warto też obsłużyć błąd duplikatu emaila z bazy danych (np. kod 23505 w Postgres)
    console.error('Błąd rejestracji:', error);
    return res.status(500).json({ error: 'Wewnętrzny błąd serwera.' });
  }
});

// ============================================================================
// ENDPOINT 2: LOGOWANIE (Odbiór z klienta -> Pobranie z DB -> Weryfikacja)
// ============================================================================
app.post('/api/login', async (req, res) => {
  try {
    // 1. MIEJSCE POBIERANIA DANYCH Z KLIENTA
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Podaj email i hasło.' });
    }

    // 2. MIEJSCE NA POBRANIE UŻYTKOWNIKA Z BAZY DANYCH
    // Szukasz użytkownika wyłącznie po unikalnym identyfikatorze (email/login).
    //
    // Przykład dla Prisma:
    // const user = await prisma.user.findUnique({ where: { email: email } });
    //
    // Przykład dla czystego SQL:
    // const result = await db.query('SELECT id, email, password_hash FROM users WHERE email = $1', [email]);
    // const user = result.rows[0];

    // Symulacja obiektu zwróconego z bazy danych na potrzeby przykładu:
    const user = {
      id: 1,
      email: 'jan@kowalski.pl',
      password_hash: '$2b$12$eImiTXuWVxfM37uY4JANjQ.W2a1.w82012345678901234567890' // przykładowy hasz z DB
    };

    // Jeśli użytkownika nie ma w bazie, zwracamy ogólny komunikat (nie zdradzamy, czy email istnieje)
    if (!user) {
      return res.status(401).json({ error: 'Nieprawidłowy email lub hasło.' });
    }

    // 3. WERYFIKACJA HASŁA
    // Porównujemy hasło wpisane przez klienta z haszem wyciągniętym z bazy
    const isPasswordValid = await bcrypt.compare(password, user.password_hash);

    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Nieprawidłowy email lub hasło.' });
    }

    // 4. SUKCES - TUTAJ GENERUJESZ SESJĘ LUB TOKEN JWT
    return res.status(200).json({ message: 'Zalogowano pomyślnie.', userId: user.id });
  } catch (error) {
    console.error('Błąd logowania:', error);
    return res.status(500).json({ error: 'Wewnętrzny błąd serwera.' });
  }
});

app.listen(3000, () => {
  console.log('Serwer działa na http://localhost:3000');
});