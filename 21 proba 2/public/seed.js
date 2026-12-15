const express = require('express');
const mysql = require('mysql2/promise');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { z } = require('zod');
  async function main() {
  const db = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',               // Takie samo hasło jak w server.js
    database: 'moje_zgloszenia'
  });
   try {
    const hash = await bcrypt.hash('Test12345!', 10);
    const people = [
      { name: 'Adam', email: 'adam@example.com', title: 'Drukarka', description: 'Drukarka w sali 12 nie działa.' },
      { name: 'Ewa', email: 'ewa@example.com', title: 'Internet', description: 'Brak Internetu w sali 15.' }
    ];
   for (const person of people) {
      await db.execute(
        'INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE name = VALUES(name), password_hash = VALUES(password_hash)',
        [person.name, person.email, hash]
      );
      const [rows] = await db.execute('SELECT id FROM users WHERE email = ?', [person.email]);
      const id = rows[0].id;
      // Usuwamy wcześniejsze przykłady tylko dla tego użytkownika, aby nie tworzyć duplikatów.
      await db.execute('DELETE FROM tickets WHERE user_id = ?', [id]);
      await db.execute('INSERT INTO tickets (user_id, title, description) VALUES (?, ?, ?)', [id, person.title, person.description]);
    }
    console.log('Utworzono konta Adam i Ewa oraz ich zgłoszenia.');
  } finally {
    await db.end();
  }
}
  main().catch(error => { console.error('Błąd przygotowania danych:', error.message); process.exitCode = 1; });

