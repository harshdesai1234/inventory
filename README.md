# Manufacturing Inventory Management System

A robust, microservices-based web application for tracking raw materials and finished goods inventory. This system allows users to view stock levels, perform CRUD operations, and receive low-stock alerts.

## Features
- **Dashboard**: Real-time summary of total items, total stock value, and active alerts.
- **Inventory Management**: Add, view, and delete inventory items.
- **Microservices Architecture**: Separate services for Inventory Management and Alerting.
- **Alert System**: Automatic notifications when stock levels fall below defined thresholds.
- **Modern UI**: Built with React and Tailwind CSS for a premium user experience.

## Tech Stack
- **Frontend**: React (Vite), Tailwind CSS
- **Backend**: Node.js, Express
- **Data storage**: JSON-based mock databases (for portability)

## Prerequisites
- Node.js (v14 or higher)
- npm (Node Package Manager)

## Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/harshdesai1234/inventory.git
cd inventory
```

### 2. Install Dependencies

**Inventory Service**
```bash
cd inventory-service
npm install
cd ..
```

**Alert Service**
```bash
cd alert-service
npm install
cd ..
```

**Frontend**
```bash
cd frontend
npm install
cd ..
```

## Running the Application

You need to run all three services simultaneously. It's recommended to use separate terminal windows for each.

**Terminal 1: Start Inventory Service (Port 5003)**
```bash
cd inventory-service
node server.js
```

**Terminal 2: Start Alert Service (Port 5002)**
```bash
cd alert-service
node server.js
```

**Terminal 3: Start Frontend (Port 3000)**
```bash
cd frontend
npm run dev
```

The application will be accessible at `http://localhost:3000`.

## API Endpoints

### Inventory Service (http://localhost:5003)
- `GET /api/inventory` - Get all items
- `POST /api/inventory` - Add new item
- `DELETE /api/inventory/:id` - Delete item

### Alert Service (http://localhost:5002)
- `GET /api/alerts/notifications` - Get current low-stock alerts
- `POST /api/alerts/config` - Configure alert thresholds

## Architecture
This project uses a monorepo structure:
- `/inventory-service`: Handles core inventory logic and data.
- `/alert-service`: Polls inventory data to generate alerts based on thresholds.
- `/frontend`: React-based user interface consuming both APIs.