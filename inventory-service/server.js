const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5001;

app.use(cors());
app.use(bodyParser.json());

const DATA_FILE = path.join(__dirname, 'inventory.json');

// Helper to read data
const readData = () => {
    try {
        const data = fs.readFileSync(DATA_FILE, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        return [];
    }
};

// Helper to write data
const writeData = (data) => {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
};

// GET /api/inventory
app.get('/api/inventory', (req, res) => {
    const data = readData();
    res.json(data);
});

// GET /api/inventory/:id
app.get('/api/inventory/:id', (req, res) => {
    const data = readData();
    const item = data.find(i => i.id == req.params.id);
    if (item) {
        res.json(item);
    } else {
        res.status(404).json({ message: 'Item not found' });
    }
});

// POST /api/inventory
app.post('/api/inventory', (req, res) => {
    const data = readData();
    const newItem = {
        id: Date.now(),
        ...req.body
    };
    data.push(newItem);
    writeData(data);
    res.status(201).json(newItem);
});

// PUT /api/inventory/:id
app.put('/api/inventory/:id', (req, res) => {
    const data = readData();
    const index = data.findIndex(i => i.id == req.params.id);
    if (index !== -1) {
        data[index] = { ...data[index], ...req.body };
        writeData(data);
        res.json(data[index]);
    } else {
        res.status(404).json({ message: 'Item not found' });
    }
});

// DELETE /api/inventory/:id
app.delete('/api/inventory/:id', (req, res) => {
    const data = readData();
    const newData = data.filter(i => i.id != req.params.id);
    if (data.length !== newData.length) {
        writeData(newData);
        res.json({ message: 'Item deleted' });
    } else {
        res.status(404).json({ message: 'Item not found' });
    }
});

const server = app.listen(5003, () => {
    console.log(`Inventory Service running on port 5003`);
});

server.on('error', (e) => {
    console.error('Server error:', e);
});

process.on('uncaughtException', (err) => {
    console.error('Uncaught Exception:', err);
});
