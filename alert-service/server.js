const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = 5002;
const INVENTORY_SERVICE_URL = 'http://localhost:5003/api/inventory';

app.use(cors());
app.use(bodyParser.json());

// In-memory store for alerts (in a real app, this would be a DB)
let alertConfigs = {};
// Example: { "1": 50 } -> Item 1 has threshold 50

// GET /api/alerts/notifications
// This endpoint fetches inventory and checks against thresholds
app.get('/api/alerts/notifications', async (req, res) => {
    try {
        const response = await axios.get(INVENTORY_SERVICE_URL);
        const inventory = response.data;
        const alerts = [];

        inventory.forEach(item => {
            // Default threshold from item data if not overridden in config
            const threshold = alertConfigs[item.id] !== undefined ? alertConfigs[item.id] : (item.min || 0);

            if (item.quantity < threshold) {
                alerts.push({
                    itemId: item.id,
                    itemName: item.name,
                    quantity: item.quantity,
                    threshold: threshold,
                    message: `Low stock warning: ${item.name} is at ${item.quantity} (Threshold: ${threshold})`
                });
            }
        });

        res.json(alerts);
    } catch (error) {
        console.error("Error fetching inventory:", error.message);
        res.status(500).json({ message: 'Failed to check alerts' });
    }
});

// GET /api/alerts/config
app.get('/api/alerts/config', (req, res) => {
    res.json(alertConfigs);
});

// POST /api/alerts/config
app.post('/api/alerts/config', (req, res) => {
    const { itemId, threshold } = req.body;
    alertConfigs[itemId] = threshold;
    res.json({ message: 'Alert configuration updated', config: alertConfigs });
});

app.listen(PORT, () => {
    console.log(`Alert Service running on port ${PORT}`);
});
