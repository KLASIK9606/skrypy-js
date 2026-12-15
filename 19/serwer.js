const http = require('http');
const express = require('express');
const WebSocket = require('ws');
const cors = require('cors');
const os = require('os');
const path = require('path');
const fs = require('fs/promises');

const app = express();
const httpServer = http.createServer(app);
const wss = new WebSocket.Server({ server: httpServer });

wss.on('connection', (socket) => {
    console.log('Nowy klient połączony');

    socket.on('message', (data, isBinary) => {
        if (isBinary) return; // Przyjmujemy tylko wiadomości tekstowe.
        const message = data.toString();
        console.log('Odebrano:', message);

        // Wysyłamy wiadomość do wszystkich, także do nadawcy.
        wss.clients.forEach((client) => {
            if (client.readyState === WebSocket.OPEN) {
                client.send(message);
            }
        });
    });

    socket.on('close', () => {
        console.log('Klient rozłączony');
    });
});

const PORT = process.env.PORT || 3000;
httpServer.listen(PORT, () => {
    console.log(`Serwer HTTP działa na http://localhost:${PORT}`);
    console.log(`Serwer WebSocket działa na ws://localhost:${PORT}`);
});