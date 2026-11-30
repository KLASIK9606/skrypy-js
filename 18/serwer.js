const express = require('express');
const cors = require('cors');
const os = require('os');
const path = require('path');
const fs = require('fs/promises'); // 1. Dodany brakujący import

const PORT = process.env.PORT || 3000;
const app = express();

app.use(express.json());
app.use(cors());

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/api/system-info', (req, res) => {
    const systemInfo = {
        osType: os.type(),
        platform: os.platform(),
        kernelVersion: os.release(),
        architecture: os.arch(),
        hostname: os.hostname(),
        totalMemory: (os.totalmem() / 1024 / 1024 / 1024).toFixed(2),
        freeMemory: (os.freemem() / 1024 / 1024 / 1024).toFixed(2),
        uptime: formatUptime(os.uptime()),
        cpus: os.cpus().map((cpu, index) => ({
            core: index + 1,
            model: cpu.model,
            speed: `${cpu.speed} MHz`,
        })),
    };
    res.json(systemInfo);
});

app.get('/api/network-stats', (req, res) => {
    const networkInterfaces = os.networkInterfaces();
    const stats = Object.entries(networkInterfaces).map(([name, interfaces]) => ({
        interface: name,
        addresses: (interfaces || []).map(i => ({
            family: i.family,
            address: i.address,
            mac: i.mac,
        })),
    }));
    res.json(stats);
});

app.get('/api/catalog', async (req, res) => {
    try {
        // 2. Poprawiona nazwa folderu - upewnij się, że taki folder istnieje obok pliku serwera
        const sciezka = path.join(__dirname, '..');
        const elementy = await fs.readdir(sciezka, { withFileTypes: true });
        
        // 3. Uwaga: to pobiera TYLKO podfoldery. Jeśli chcesz też pliki, usuń linijkę z .filter(...)
        const foldery = elementy
            .filter(element => element.isDirectory())
            .map(folder => folder.name);

        res.json({ folders: foldery });
    } catch (err) {
        console.error('Błąd /api/catalog:', err.message);
        res.status(500).json({ error: err.message });
    }
});

function formatUptime(seconds) {
    const days = Math.floor(seconds / (24 * 3600));
    const hours = Math.floor((seconds % (24 * 3600)) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${days}d ${hours}h ${minutes}m ${secs}s`;
}

app.listen(PORT, () => {
    console.log(`Serwer działa na http://localhost:${PORT}`);
});