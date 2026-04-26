# Simako Hotel Point of Sale (POS) System

A comprehensive full-stack POS system designed specifically for Simako Hotel, featuring guest management, restaurant/bar ordering, inventory management, payment processing, room service orders, staff management, and advanced reporting/analytics.

## Features

### Core Functionality
- **Guest Management**: Register, track, and manage hotel guests with detailed profiles
- **Order Management**: Handle restaurant, bar, and room service orders
- **Menu Management**: Create and manage menu categories and items
- **Inventory Management**: Track stock levels, manage suppliers, and get low-stock alerts
- **Payment Processing**: Support for multiple payment methods including Stripe integration
- **Staff Management**: Manage staff members, roles, and permissions
- **Room Management**: Track room availability and status
- **Reporting & Analytics**: 
  - Sales reports with daily/weekly/monthly breakdown
  - Inventory reports with low-stock alerts
  - Guest analytics and spending patterns
  - Menu popularity and revenue analysis
  - Dashboard with key metrics

### Technical Stack

**Backend:**
- Node.js with Express.js
- PostgreSQL database
- JWT authentication
- Stripe payment integration
- RESTful API architecture

**Frontend:**
- React.js
- React Router for navigation
- Axios for API calls
- Chart.js for analytics visualization
- Responsive design with CSS3

## Project Structure

```
simako-hotel-pos/
├── backend/
│   ├── controllers/          # Business logic
│   ├── routes/              # API routes
│   ├── middleware/          # Authentication & error handling
│   ├── database/            # DB connection & schema
│   ├── package.json
│   ├── .env.example
│   └── index.js            # Server entry point
├── frontend/
│   ├── src/
│   │   ├── pages/          # Page components
│   │   ├── components/     # Reusable components
│   │   ├── services/       # API service calls
│   │   ├── styles/         # CSS files
│   │   ├── App.js
│   │   └── index.js
│   ├── public/
│   ├── package.json
│   └── Dockerfile
├── docker-compose.yml
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js 18+ 
- PostgreSQL 12+
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file:
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```
PORT=5000
DATABASE_URL=postgresql://user:password@localhost:5432/simako_hotel_pos
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
STRIPE_SECRET_KEY=your_stripe_key
STRIPE_PUBLIC_KEY=your_stripe_public_key
```

5. Start the server:
```bash
npm run dev
```

The backend will be available at `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will be available at `http://localhost:3000`

### Docker Setup (Recommended)

1. Ensure Docker and Docker Compose are installed

2. Build and start all services:
```bash
docker-compose up --build
```

Services will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- PostgreSQL: localhost:5432

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - Register new user
- `POST /api/auth/logout` - Logout

### Guests
- `GET /api/guests` - Get all guests
- `GET /api/guests/:id` - Get guest details
- `POST /api/guests` - Create new guest
- `PUT /api/guests/:id` - Update guest
- `DELETE /api/guests/:id` - Delete guest

### Orders
- `GET /api/orders` - Get all orders
- `GET /api/orders/:id` - Get order details
- `POST /api/orders` - Create order
- `PUT /api/orders/:id` - Update order status

### Menu
- `GET /api/menu/items` - Get all menu items
- `GET /api/menu/categories` - Get categories
- `GET /api/menu/category/:categoryId` - Get items by category
- `POST /api/menu/items` - Create menu item
- `PUT /api/menu/items/:id` - Update menu item
- `DELETE /api/menu/items/:id` - Delete menu item

### Inventory
- `GET /api/inventory` - Get all inventory items
- `GET /api/inventory/low-stock` - Get low stock items
- `POST /api/inventory` - Create inventory item
- `PUT /api/inventory/:id` - Update inventory
- `DELETE /api/inventory/:id` - Delete inventory item

### Payments
- `POST /api/payments` - Process payment
- `GET /api/payments/history/:guest_id` - Get payment history
- `POST /api/payments/:payment_id/refund` - Refund payment

### Staff
- `GET /api/staff` - Get all staff
- `GET /api/staff/:id` - Get staff details
- `GET /api/staff/role/:role` - Get staff by role
- `PUT /api/staff/:id` - Update staff
- `DELETE /api/staff/:id` - Deactivate staff

### Reports
- `GET /api/reports/sales` - Sales report
- `GET /api/reports/inventory` - Inventory report
- `GET /api/reports/guests` - Guest report
- `GET /api/reports/menu-popularity` - Menu popularity report
- `GET /api/reports/dashboard` - Dashboard statistics

### Rooms
- `GET /api/rooms` - Get all rooms
- `GET /api/rooms/:id` - Get room details
- `GET /api/rooms/available` - Get available rooms
- `PUT /api/rooms/:id` - Update room status

## Default Credentials

The system comes with a default admin account for testing:
- **Username**: admin
- **Password**: password123

⚠️ Change these credentials in production!

## Database Schema

The system uses PostgreSQL with the following main tables:
- `users` - Staff/user accounts
- `guests` - Hotel guests
- `rooms` - Hotel rooms
- `menu_categories` - Food/beverage categories
- `menu_items` - Individual menu items
- `orders` - Customer orders
- `order_items` - Items in each order
- `inventory` - Stock management
- `payments` - Payment records
- `reports` - Stored report data

## Security Features

- JWT-based authentication
- Role-based access control (RBAC)
- Password hashing with bcryptjs
- Protected API endpoints
- CORS configuration
- Environment variable protection

## Future Enhancements

- Real-time order notifications
- Mobile app support
- Advanced analytics dashboards
- Integration with POS hardware
- Multi-language support
- SMS/Email notifications
- Loyalty program management
- Table reservation system
- Kitchen display system (KDS)
- Advanced access controls and audit logs

## Troubleshooting

### Port Already in Use
If ports 3000, 5000, or 5432 are in use, modify the docker-compose.yml or environment configuration.

### Database Connection Issues
Ensure PostgreSQL is running and the DATABASE_URL is correct in your .env file.

### CORS Errors
Make sure the frontend proxy setting matches your backend URL.

## Support & Documentation

For detailed API documentation and examples, refer to the inline code comments and API endpoint descriptions above.

## License

Copyright © 2026 Simako Hotel. All rights reserved.

## Contributors

- Development Team

---

**Last Updated**: April 26, 2026
**Version**: 1.0.0
