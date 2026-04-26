# Simako Hotel POS System - Quick Start Guide

## 🚀 Quick Setup (5 minutes)

### Option 1: Docker (Recommended - Easiest)

```bash
# Clone or enter the project directory
cd /workspaces/codespaces-blank

# Start all services
docker-compose up --build

# Wait for all services to start (~2-3 minutes)
# Frontend: http://localhost:3000
# Backend: http://localhost:5000
# Database: localhost:5432
```

### Option 2: Manual Setup

#### Terminal 1 - Database
```bash
# Make sure PostgreSQL is running
# Create database if not using Docker
createdb simako_hotel_pos
```

#### Terminal 2 - Backend
```bash
cd backend
npm install
npm run dev
# Backend running on http://localhost:5000
```

#### Terminal 3 - Frontend
```bash
cd frontend
npm install
npm start
# Frontend running on http://localhost:3000
```

## 🔐 Login Credentials

```
Username: admin
Password: password123
```

**⚠️ Change these credentials immediately in production!**

## 📋 Main Features & Where to Find Them

| Feature | URL | Description |
|---------|-----|-------------|
| Dashboard | `/dashboard` | Overview of daily revenue, guests, orders, inventory alerts |
| Guests | `/guests` | Manage guest profiles, track check-ins/outs |
| Orders | `/orders` | Create and manage restaurant/bar/room service orders |
| Inventory | `/inventory` | Track stock levels, low-stock alerts, supplier info |
| Reports | `/reports` | Sales, inventory, guest, and menu popularity analytics |

## 🔌 API Examples

### Create a Guest
```bash
curl -X POST http://localhost:5000/api/guests \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "first_name": "John",
    "last_name": "Doe",
    "email": "john@example.com",
    "phone": "1234567890",
    "room_number": "101"
  }'
```

### Create an Order
```bash
curl -X POST http://localhost:5000/api/orders \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "guest_id": 1,
    "order_type": "restaurant",
    "items": [
      {"menu_item_id": 1, "quantity": 2}
    ]
  }'
```

### Process Payment
```bash
curl -X POST http://localhost:5000/api/payments \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "order_id": 1,
    "guest_id": 1,
    "amount": 50.00,
    "payment_method": "cash"
  }'
```

## 📁 Project Structure

```
/
├── backend/              # Node.js Express server
│   ├── controllers/      # Business logic
│   ├── routes/          # API endpoints
│   ├── middleware/      # Auth & error handling
│   ├── database/        # DB connection & schema
│   └── index.js         # Entry point
├── frontend/            # React application
│   ├── src/
│   │   ├── pages/      # Page components
│   │   ├── components/ # Reusable components
│   │   ├── services/   # API calls
│   │   └── styles/     # CSS styling
│   └── package.json
├── docker-compose.yml   # Docker configuration
└── README.md           # Full documentation
```

## 🛠️ Common Tasks

### Add a Menu Item
1. Go to Admin (when admin panel is implemented)
2. Click "Menu Management"
3. Create category if needed
4. Add item with name, description, price, image

### Check Low Stock Items
1. Go to Inventory page
2. Click "Low Stock" button to filter
3. Reorder items as needed

### View Sales Report
1. Go to Reports
2. Click "Sales" tab
3. View daily/weekly revenue trends

### Change User Password
- Currently implemented at registration only
- Implement change password feature in the Auth controller

## ⚙️ Environment Variables

**Backend (.env):**
```
PORT=5000
DATABASE_URL=postgresql://user:password@localhost:5432/simako_hotel_pos
JWT_SECRET=your_secret_key
NODE_ENV=development
STRIPE_SECRET_KEY=your_stripe_key
STRIPE_PUBLIC_KEY=your_stripe_public_key
```

**Frontend (.env):**
```
REACT_APP_API_URL=http://localhost:5000/api
```

## 🔧 Useful Commands

```bash
# Backend
npm run dev          # Start with hot reload
npm test             # Run tests
npm start            # Production start

# Frontend
npm start            # Development server
npm build            # Build for production
npm test             # Run tests

# Docker
docker-compose up --build      # Start all services
docker-compose down            # Stop all services
docker-compose logs backend    # View backend logs
docker-compose logs frontend   # View frontend logs
```

## 🐛 Troubleshooting

### "Port 5000 already in use"
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Or change port in .env
PORT=5001
```

### "Database connection refused"
- Ensure PostgreSQL is running
- Check DATABASE_URL in .env
- Verify database exists with: `createdb simako_hotel_pos`

### "Cannot find module"
```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

### CORS Errors
- Check that backend is running on port 5000
- Verify REACT_APP_API_URL in frontend/.env

## 📚 Next Steps

1. ✅ Complete the user authentication system
2. ✅ Implement role-based access control
3. Integrate with payment gateway (Stripe)
4. Set up email notifications
5. Create admin panel
6. Add real-time updates with WebSocket
7. Deploy to production

## 📞 Support

Check the main README.md for:
- Complete API documentation
- Database schema details
- Security configuration
- Performance optimization tips

---

**Need Help?** Check the browser console and server logs for error messages.

**Last Updated**: April 26, 2026
