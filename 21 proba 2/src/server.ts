import express, { NextFunction, Request, Response } from 'express';
import mysql, { RowDataPacket } from 'mysql2/promise';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import path from 'node:path';
import { z } from 'zod';

type UserRow = RowDataPacket & {
  id: number;
  name: string;
  password_hash: string;
};

type RoleRow = RowDataPacket & {
  Role: 'user' | 'admin';
};

const app = express();
const SECRET = 'to-jest-sekret-tylko-do-cwiczen-lokalnych-12345';

const db = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'system_rle'
});

app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

async function requireAdmin(req: Request, res: Response, next: NextFunction): Promise<void> {
  const authorization = req.headers.authorization;
  const match = authorization?.match(/^Bearer\s+(.+)$/i);

  if (!match) {
    res.status(401).json({ error: 'Brak tokenu logowania' });
    return;
  }

  let userId: number;
  try {
    const payload = jwt.verify(match[1], SECRET);
    if (typeof payload !== 'object' || payload === null || typeof payload.id !== 'number') {
      res.status(401).json({ error: 'Nieprawidłowy token logowania' });
      return;
    }
    userId = payload.id;
  } catch {
    res.status(401).json({ error: 'Brak lub nieważny token logowania' });
    return;
  }

  try {
    const [rows] = await db.execute<RoleRow[]>(
      'SELECT Role FROM users WHERE ID = ?',
      [userId]
    );

    if (!rows.length) {
      res.status(401).json({ error: 'Użytkownik nie istnieje' });
      return;
    }

    if (rows[0].Role !== 'admin') {
      res.status(403).json({ error: 'Ta funkcja jest dostępna tylko dla administratora' });
      return;
    }

    next();
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Błąd sprawdzania uprawnień' });
  }
}

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1)
});

app.post('/api/login', async (req, res) => {
  const checked = loginSchema.safeParse(req.body);
  if (!checked.success) {
    return res.status(400).json({ error: 'Niepoprawne dane logowania' });
  }

  try {
    const { email, password } = checked.data;
    const [rows] = await db.execute<UserRow[]>(
      'SELECT ID AS id, username AS name, hashedPassword AS password_hash FROM users WHERE email = ?',
      [email]
    );
    const user = rows[0];

    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return res.status(401).json({ error: 'Błędny e-mail lub hasło' });
    }

    const token = jwt.sign({ id: user.id }, SECRET, { expiresIn: '1h' });
    res.json({ token, name: user.name });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Błąd serwera lub połączenia z bazą' });
  }
});

app.post('/api/register', async (req, res) => {
  const { email, password, username } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    await db.execute(
      'INSERT INTO users (username, email, hashedPassword, Role) VALUES (?, ?, ?, ?)',
      [username, email, hashedPassword, 'user']
    );
    res.json({ message: 'Użytkownik zarejestrowany pomyślnie' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Błąd serwera lub połączenia z bazą' });
  }
});

function rleCompress(str: string): string {
  if (!str) return '';

  let result = '';
  let count = 1;

  for (let i = 0; i < str.length; i++) {
    if (str[i] === str[i + 1]) {
      count++;
    } else {
      result += `${count}${str[i]}`;
      count = 1;
    }
  }

  return result;
}

function rleDecompress(str: string): string {
  if (!str) return '';

  // Sprawdzenie, czy cały ciąg składa się wyłącznie z par [liczba][znak]
  const isValidFormat = /^(\d+[\s\S])+$/.test(str);
  if (!isValidFormat) {
    throw new Error('Niepoprawny format danych RLE.');
  }

  let result = '';
  // Dopasowuje jedną lub więcej cyfr (\d+) oraz dokładnie jeden dowolny znak po nich (w tym enter)
  const regex = /(\d+)([\s\S])/g;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(str)) !== null) {
    const count = parseInt(match[1], 10);
    const char = match[2];

    // Zabezpieczenie przed zawieszeniem serwera (DoS)
    if (count > 100_000) {
      throw new Error('Zbyt duża liczba powtórzeń dla pojedynczego znaku.');
    }

    result += char.repeat(count);
  }

  return result;
}

app.get('/api/rle/decompress', requireAdmin, async (req, res) => {
  const input = req.query.input;

  if (typeof input !== 'string') {
    return res.status(400).json({ error: 'Parametr "input" jest wymagany i musi być tekstem.' });
  }

  try {
    const decompressed = rleDecompress(input);
    res.json({
      compressed: input,
      decompressed
    });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.get('/api/rle/compress', requireAdmin, async (req, res) => {
  const input = req.query.input;

  if (typeof input !== 'string') {
    return res.status(400).json({ error: 'Parametr "input" jest wymagany i musi być tekstem.' });
  }

  const compressed = rleCompress(input);

  res.json({ 
    original: input,
    compressed 
  });
});

app.listen(3000, () => console.log('Otwórz http://localhost:3000'));
