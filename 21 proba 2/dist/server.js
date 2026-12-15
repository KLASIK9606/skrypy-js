"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const promise_1 = __importDefault(require("mysql2/promise"));
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const node_path_1 = __importDefault(require("node:path"));
const zod_1 = require("zod");
const app = (0, express_1.default)();
const SECRET = 'to-jest-sekret-tylko-do-cwiczen-lokalnych-12345';
const db = promise_1.default.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'system_rle'
});
app.use(express_1.default.json());
app.use(express_1.default.static(node_path_1.default.join(__dirname, '..', 'public')));
async function requireAdmin(req, res, next) {
    const authorization = req.headers.authorization;
    const match = authorization?.match(/^Bearer\s+(.+)$/i);
    if (!match) {
        res.status(401).json({ error: 'Brak tokenu logowania' });
        return;
    }
    let userId;
    try {
        const payload = jsonwebtoken_1.default.verify(match[1], SECRET);
        if (typeof payload !== 'object' || payload === null || typeof payload.id !== 'number') {
            res.status(401).json({ error: 'Nieprawidłowy token logowania' });
            return;
        }
        userId = payload.id;
    }
    catch {
        res.status(401).json({ error: 'Brak lub nieważny token logowania' });
        return;
    }
    try {
        const [rows] = await db.execute('SELECT Role FROM users WHERE ID = ?', [userId]);
        if (!rows.length) {
            res.status(401).json({ error: 'Użytkownik nie istnieje' });
            return;
        }
        if (rows[0].Role !== 'admin') {
            res.status(403).json({ error: 'Ta funkcja jest dostępna tylko dla administratora' });
            return;
        }
        next();
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Błąd sprawdzania uprawnień' });
    }
}
const loginSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    password: zod_1.z.string().min(1)
});
app.post('/api/login', async (req, res) => {
    const checked = loginSchema.safeParse(req.body);
    if (!checked.success) {
        return res.status(400).json({ error: 'Niepoprawne dane logowania' });
    }
    try {
        const { email, password } = checked.data;
        const [rows] = await db.execute('SELECT ID AS id, username AS name, hashedPassword AS password_hash FROM users WHERE email = ?', [email]);
        const user = rows[0];
        if (!user || !(await bcrypt_1.default.compare(password, user.password_hash))) {
            return res.status(401).json({ error: 'Błędny e-mail lub hasło' });
        }
        const token = jsonwebtoken_1.default.sign({ id: user.id }, SECRET, { expiresIn: '1h' });
        res.json({ token, name: user.name });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Błąd serwera lub połączenia z bazą' });
    }
});
app.post('/api/register', async (req, res) => {
    const { email, password, username } = req.body;
    try {
        const hashedPassword = await bcrypt_1.default.hash(password, 10);
        await db.execute('INSERT INTO users (username, email, hashedPassword, Role) VALUES (?, ?, ?, ?)', [username, email, hashedPassword, 'user']);
        res.json({ message: 'Użytkownik zarejestrowany pomyślnie' });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Błąd serwera lub połączenia z bazą' });
    }
});
function rleCompress(str) {
    if (!str)
        return '';
    let result = '';
    let count = 1;
    for (let i = 0; i < str.length; i++) {
        if (str[i] === str[i + 1]) {
            count++;
        }
        else {
            result += `${count}${str[i]}`;
            count = 1;
        }
    }
    return result;
}
function rleDecompress(str) {
    if (!str)
        return '';
    // Sprawdzenie, czy cały ciąg składa się wyłącznie z par [liczba][znak]
    const isValidFormat = /^(\d+[\s\S])+$/.test(str);
    if (!isValidFormat) {
        throw new Error('Niepoprawny format danych RLE.');
    }
    let result = '';
    // Dopasowuje jedną lub więcej cyfr (\d+) oraz dokładnie jeden dowolny znak po nich (w tym enter)
    const regex = /(\d+)([\s\S])/g;
    let match;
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
    }
    catch (error) {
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
