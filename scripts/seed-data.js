const fs = require('fs');
const path = require('path');

const materials = [
    { name: 'Steel Sheet 5mm', category: 'Raw Material', unit: 'Sheet', min: 20 },
    { name: 'Aluminum Ingot', category: 'Raw Material', unit: 'kg', min: 100 },
    { name: 'Copper Wire 2mm', category: 'Raw Material', unit: 'm', min: 500 },
    { name: 'Plastic Pellets (Red)', category: 'Raw Material', unit: 'kg', min: 200 },
    { name: 'Bolts M6', category: 'Component', unit: 'pcs', min: 1000 },
    { name: 'Nuts M6', category: 'Component', unit: 'pcs', min: 1000 },
    { name: 'Widget A Casing', category: 'Component', unit: 'pcs', min: 50 },
    { name: 'Widget B Base', category: 'Component', unit: 'pcs', min: 50 },
    { name: 'Finished Widget A', category: 'Finished Goods', unit: 'unit', min: 10 },
    { name: 'Finished Widget B', category: 'Finished Goods', unit: 'unit', min: 10 },
];

const generateData = () => {
    const data = materials.map((item, index) => ({
        id: index + 1,
        ...item,
        quantity: Math.floor(Math.random() * 500) + 10,
        price: (Math.random() * 100).toFixed(2)
    }));
    
    return data;
};

const data = generateData();
fs.writeFileSync(path.join(__dirname, '../inventory-service/inventory.json'), JSON.stringify(data, null, 2));
console.log('Mock inventory.json generated in inventory-service');
