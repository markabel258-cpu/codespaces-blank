# GitHub Copilot Instructions
# Simako Hotel POS System Development

## Project Overview
Complete full-stack POS (Point of Sale) system for Simako Hotel built with:
- Backend: Node.js/Express + PostgreSQL
- Frontend: React.js
- Deployment: Docker Compose

## Architecture
- RESTful API with JWT authentication
- Role-based access control
- Real-time order and inventory management
- Payment processing with Stripe integration
- Comprehensive analytics and reporting

## Running the Application

### Development Environment
```bash
# Start all services with Docker
docker-compose up --build

# Or manually:
# Terminal 1 - Backend
cd backend && npm install && npm run dev

# Terminal 2 - PostgreSQL (if not using Docker)
# Ensure PostgreSQL is running and database is created

# Terminal 3 - Frontend
cd frontend && npm install && npm start
```

## Key Features Implemented
1. ✅ Guest billing/checkout system
2. ✅ Restaurant/bar ordering
3. ✅ Inventory management with low-stock alerts
4. ✅ Payment processing (cash & Stripe)
5. ✅ Room service orders
6. ✅ Staff management with roles
7. ✅ Advanced reporting & analytics
8. ✅ Dashboard with key metrics

## API Base URL
- Development: `http://localhost:5000/api`
- Frontend Proxy: Configured in package.json

## Database
- PostgreSQL with auto-initialization
- Tables: users, guests, rooms, menu items, orders, payments, inventory, reports
- Connection: `postgresql://user:password@localhost:5432/simako_hotel_pos`

## Default Test Credentials
- Username: admin
- Password: password123

⚠️ Change in production!

## Deployment Notes
- Stripe keys required for payment processing
- JWT secret must be strong and unique
- PostgreSQL user must have proper permissions
- CORS configured for frontend communication
- All sensitive data in environment variables

## Code Style
- ES6+ JavaScript
- React functional components with hooks
- Express middleware pattern
- PostgreSQL parameterized queries (SQL injection prevention)

## Performance Considerations
- Pagination implemented for large data sets
- Chart.js for efficient analytics rendering
- Connection pooling configured
- Database indexes on frequently queried fields

## Security
- Password hashing with bcryptjs
- JWT token expiration (24 hours)
- Request validation on all endpoints
- CORS enabled for localhost development
- SQL injection prevention through parameterized queries
