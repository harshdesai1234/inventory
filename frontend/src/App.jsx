import React, { useState, useEffect } from 'react';
import axios from 'axios';

const INVENTORY_API = 'http://localhost:5003/api/inventory';
const ALERT_API = 'http://localhost:5002/api/alerts/notifications';

function App() {
    const [inventory, setInventory] = useState([]);
    const [alerts, setAlerts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [view, setView] = useState('dashboard'); // dashboard, inventory, alerts

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [invRes, alertRes] = await Promise.all([
                axios.get(INVENTORY_API),
                axios.get(ALERT_API)
            ]);
            setInventory(invRes.data);
            setAlerts(alertRes.data);
        } catch (error) {
            console.error("Error fetching data", error);
        } finally {
            setLoading(false);
        }
    };

    const deleteItem = async (id) => {
        if (!window.confirm("Are you sure?")) return;
        try {
            await axios.delete(`${INVENTORY_API}/${id}`);
            fetchData();
        } catch (error) {
            console.error("Delete failed", error);
        }
    };

    const Dashboard = () => {
        const totalItems = inventory.length;
        const totalStock = inventory.reduce((acc, item) => acc + (item.quantity || 0), 0);
        const lowStockCount = alerts.length;

        return (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
                    <h3 className="text-gray-500 text-sm font-medium">Total Items</h3>
                    <p className="text-3xl font-bold text-gray-800">{totalItems}</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
                    <h3 className="text-gray-500 text-sm font-medium">Total Stock Quantity</h3>
                    <p className="text-3xl font-bold text-gray-800">{totalStock}</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-red-500">
                    <h3 className="text-gray-500 text-sm font-medium">Low Stock Alerts</h3>
                    <p className="text-3xl font-bold text-red-600">{lowStockCount}</p>
                </div>
            </div>
        );
    };

    const InventoryList = () => (
        <div className="bg-white rounded-lg shadow overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Quantity</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Unit</th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {inventory.map((item) => (
                        <tr key={item.id} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">#{item.id}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.name}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.category}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.quantity}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.unit}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                <button onClick={() => deleteItem(item.id)} className="text-red-600 hover:text-red-900">Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );

    const AlertsList = () => (
        <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold mb-4">Active Alerts</h2>
            {alerts.length === 0 ? (
                <p className="text-gray-500">No active alerts.</p>
            ) : (
                <ul className="space-y-3">
                    {alerts.map((alert, idx) => (
                        <li key={idx} className="bg-red-50 text-red-700 p-4 rounded border border-red-200 flex justify-between items-center">
                            <span>{alert.message}</span>
                            <span className="font-bold">{alert.quantity} / {alert.threshold}</span>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );

    const ItemForm = () => {
        const [formData, setFormData] = useState({
            name: '',
            category: 'Raw Material',
            quantity: 0,
            unit: 'pcs',
            min: 10,
            price: 0
        });

        const handleSubmit = async (e) => {
            e.preventDefault();
            try {
                // Determine if we are adding specific alert config or just default
                // For now just add item
                await axios.post(INVENTORY_API, formData);

                // Optionally set alert config if needed, but let's stick to basic flow
                if (formData.min > 0) {
                    // We need the ID of the new item to set alert config, but our mock API 
                    // returns the new item. Let's assume we want to just rely on client side or default.
                    // The backend mock currently doesn't link them automatically, but for this demo 
                    // we can just add the item.
                }

                alert('Item added successfully!');
                setView('inventory');
                fetchData();
            } catch (error) {
                console.error("Error adding item", error);
                alert('Failed to add item');
            }
        };

        return (
            <div className="bg-white shadow sm:rounded-lg p-6 max-w-2xl mx-auto">
                <h3 className="text-lg leading-6 font-medium text-gray-900 mb-6">Add New Inventory Item</h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Name</label>
                        <input type="text" required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                            value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Category</label>
                            <select className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                                value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })}>
                                <option>Raw Material</option>
                                <option>Component</option>
                                <option>Finished Goods</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Unit</label>
                            <input type="text" required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                                value={formData.unit} onChange={e => setFormData({ ...formData, unit: e.target.value })} />
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Quantity</label>
                            <input type="number" required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                                value={formData.quantity} onChange={e => setFormData({ ...formData, quantity: Number(e.target.value) })} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Min Threshold</label>
                            <input type="number" required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                                value={formData.min} onChange={e => setFormData({ ...formData, min: Number(e.target.value) })} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Price</label>
                            <input type="number" step="0.01" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                                value={formData.price} onChange={e => setFormData({ ...formData, price: Number(e.target.value) })} />
                        </div>
                    </div>

                    <div className="flex justify-end space-x-3">
                        <button type="button" onClick={() => setView('inventory')} className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50">
                            Cancel
                        </button>
                        <button type="submit" className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700">
                            Save Item
                        </button>
                    </div>
                </form>
            </div>
        );
    };

    return (
        <div className="min-h-screen bg-gray-100 font-sans text-gray-900">
            <nav className="bg-white shadow">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex">
                            <div className="flex-shrink-0 flex items-center">
                                <h1 className="text-xl font-bold text-indigo-600">IMS</h1>
                            </div>
                            <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                                <button onClick={() => setView('dashboard')} className={`${view === 'dashboard' ? 'border-indigo-500 text-gray-900' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium`}>
                                    Dashboard
                                </button>
                                <button onClick={() => setView('inventory')} className={`${view === 'inventory' ? 'border-indigo-500 text-gray-900' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium`}>
                                    Inventory
                                </button>
                                <button onClick={() => setView('alerts')} className={`${view === 'alerts' ? 'border-indigo-500 text-gray-900' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium`}>
                                    Alerts ({alerts.length})
                                </button>
                            </div>
                        </div>
                        <div className="flex items-center space-x-4">
                            <button onClick={() => setView('form')} className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md sm:text-sm font-medium">Add Item</button>
                            <button onClick={fetchData} className="p-2 rounded-full text-gray-400 hover:text-gray-500">Wait/Refresh</button>
                        </div>
                    </div>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                {loading ? <div className="text-center mt-10">Loading...</div> : (
                    <>
                        {view === 'dashboard' && <Dashboard />}
                        {view === 'inventory' && <InventoryList />}
                        {view === 'alerts' && <AlertsList />}
                        {view === 'form' && <ItemForm />}
                    </>
                )}
            </main>
        </div>
    );
}



export default App;
