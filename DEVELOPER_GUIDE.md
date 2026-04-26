# Simako Hotel POS - Developer Guide

## Architecture Overview

The Simako Hotel POS system is built with a modern full-stack architecture:

```
┌─────────────────────────────────────────────────────────────────┐
│                        Client Browser                            │
│                      (React.js Frontend)                         │
├─────────────────────────────────────────────────────────────────┤
│                         HTTP/REST                                │
├─────────────────────────────────────────────────────────────────┤
│                   Express.js API Server                          │
│  (Controllers → Routes → Middleware → Database)                  │
├─────────────────────────────────────────────────────────────────┤
│                      PostgreSQL Database                         │
└─────────────────────────────────────────────────────────────────┘
```

## Backend Architecture

### Directory Structure
```
backend/
├── controllers/        # Business logic layer
│   ├── authController.js
│   ├── guestController.js
│   ├── orderController.js
│   ├── menuController.js
│   ├── inventoryController.js
│   ├── paymentController.js
│   ├── staffController.js
│   ├── reportController.js
│   └── roomController.js
├── routes/            # API endpoint definitions
│   ├── auth.js
│   ├── guests.js
│   ├── orders.js
│   ├── menu.js
│   ├── inventory.js
│   ├── payments.js
│   ├── staff.js
│   ├── reports.js
│   └── rooms.js
├── middleware/        # Cross-cutting concerns
│   └── auth.js        # JWT and role-based auth
├── database/          # Database layer
│   ├── connection.js   # PostgrSQL connection pool
│   └── schema.js       # Table creation and initialization
├── models/            # (Optional) ORM models
├── index.js           # Server entry point
├── package.json
├── .env
└── Dockerfile
```

## Frontend Architecture

### Directory Structure
```
frontend/
├── src/
│   ├── pages/         # Full page components
│   │   ├── Login.js
│   │   ├── Dashboard.js
│   │   ├── Guests.js
│   │   ├── Orders.js
│   │   ├── Inventory.js
│   │   └── Reports.js
│   ├── components/    # Reusable components
│   │   ├── Navbar.js
│   │   ├── DashboardCard.js
│   │   ├── SalesChart.js
│   │   ├── GuestForm.js
│   │   ├── OrderForm.js
│   │   └── InventoryForm.js
│   ├── services/      # API integration
│   │   └── api.js     # Axios instance + API calls
│   ├── styles/        # CSS files
│   │   ├── App.css
│   │   ├── Auth.css
│   │   ├── Components.css
│   │   ├── Dashboard.css
│   │   ├── Guests.css
│   │   ├── Orders.css
│   │   ├── Inventory.css
│   │   ├── Reports.css
│   │   └── Navbar.css
│   ├── App.js         # Main app component with routing
│   └── index.js       # React entry point
├── public/
│   └── index.html
├── package.json
├── .env
└── Dockerfile
```

## Data Flow

### Creating an Order (Example Flow)

1. **Frontend**: User selects guest and menu items in `/orders` page
2. **Frontend**: Submits form → `services/api.js` → `orderAPI.create(data)`
3. **Backend**: `POST /api/orders` → `routes/orders.js` → `orderController.createOrder()`
4. **Backend**: 
   - Validates input
   - Fetches menu item prices from database
   - Calculates totals
   - Inserts order and order items
   - Returns created order
5. **Frontend**: Receives response, updates UI, shows success message

### Authentication Flow

1. **Frontend**: User inputs credentials in `/login`
2. **Frontend**: Submits → `authAPI.login(username, password)`
3. **Backend**: `POST /api/auth/login` → `authController.login()`
   - Validates username
   - Verifies password with bcrypt
   - Generates JWT token
   - Returns token and user info
4. **Frontend**: Stores token in localStorage
5. **Frontend**: Includes token in all subsequent API requests via Axios interceptor
6. **Backend**: All protected routes verify JWT via `authMiddleware`

## Adding New Features

### Step 1: Create Database Table
Update `backend/database/schema.js`:
```javascript
await pool.query(`
  CREATE TABLE IF NOT EXISTS your_table (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  );
`);
```

### Step 2: Create Controller
Create `backend/controllers/yourController.js`:
```javascript
const pool = require('../database/connection');

exports.getAll = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM your_table');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
```

### Step 3: Create Routes
Create `backend/routes/your.js`:
```javascript
const express = require('express');
const yourController = require('../controllers/yourController');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

router.get('/', authMiddleware, yourController.getAll);

module.exports = router;
```

### Step 4: Add to Main Server
In `backend/index.js`:
```javascript
app.use('/api/your', require('./routes/your'));
```

### Step 5: Create API Service
In `frontend/src/services/api.js`:
```javascript
export const yourAPI = {
  getAll: () => api.get('/your'),
  create: (data) => api.post('/your', data),
  update: (id, data) => api.put(`/your/${id}`, data),
  delete: (id) => api.delete(`/your/${id}`),
};
```

### Step 6: Create Frontend Page
Create `frontend/src/pages/Your.js`:
```javascript
import React, { useEffect, useState } from 'react';
import { yourAPI } from '../services/api';

const Your = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await yourAPI.getAll();
      setData(response.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="your-container">
      {/* Your component content */}
    </div>
  );
};

export default Your;
```

### Step 7: Add Route to App
In `frontend/src/App.js`:
```javascript
import Your from './pages/Your';

<Route
  path="/your"
  element={
    <ProtectedRoute>
      <Your />
    </ProtectedRoute>
  }
/>
```

## Best Practices

### Backend
- ✅ Use parameterized queries to prevent SQL injection
- ✅ Validate all input data
- ✅ Use descriptive error messages
- ✅ Implement proper logging
- ✅ Use environment variables for configuration
- ✅ Handle async/await errors properly
- ✅ Use middleware for cross-cutting concerns

### Frontend
- ✅ Use functional components with hooks
- ✅ Keep components focused and reusable
- ✅ Manage state efficiently
- ✅ Use CSS modules for styling
- ✅ Implement proper error handling
- ✅ Add loading indicators
- ✅ Validate user input

### General
- ✅ Follow consistent naming conventions
- ✅ Keep functions small and focused
- ✅ Add comments for complex logic
- ✅ Use meaningful variable names
- ✅ Test your code before deployment
- ✅ Implement proper security measures

## Common Patterns

### Fetch Data with Loading State
```javascript
const [data, setData] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState('');

useEffect(() => {
  const fetchData = async () => {
    try {
      const response = await api.getAll();
      setData(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  fetchData();
}, []);

if (loading) return <div>Loading...</div>;
if (error) return <div>{error}</div>;
```

### Handle Form Submission
```javascript
const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    await api.create(formData);
    // Refresh data or navigate
    fetchData();
  } catch (err) {
    setError(err.message);
  }
};
```

### Protected Route
```javascript
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/login" />;
};
```

## Testing

### Backend (Jest)
```bash
npm test

# Test specific file
npm test -- guestController.test.js
```

### Frontend (React Testing Library)
```bash
npm test
```

## Performance Tips

1. **Database Indexes**: Add indexes on frequently queried fields
2. **Pagination**: Implement pagination for large datasets
3. **Caching**: Cache frequently accessed data
4. **Lazy Loading**: Load components only when needed
5. **Code Splitting**: Split frontend bundle for faster initial load
6. **Connection Pooling**: Already configured in backend

## Debugging

### Backend
```bash
# Enable debug mode
DEBUG=express:* npm run dev

# View server logs
pm2 logs

# Database query logging
console.log('Query:', query, 'Params:', params);
```

### Frontend
```bash
# Browser DevTools Console (F12)
# Check Network tab for API calls
# Check Storage for tokens/data

# Enable debug logging
localStorage.setItem('debug', 'true');
```

## Deployment Checklist

- [ ] Update environment variables for production
- [ ] Enable HTTPS
- [ ] Set strong JWT secret
- [ ] Configure proper CORS
- [ ] Enable database backups
- [ ] Set up monitoring and logging
- [ ] Configure rate limiting
- [ ] Test all features thoroughly
- [ ] Documentation updated
- [ ] Security audit completed

---

**Happy Coding!** 🚀
