#!/bin/bash

# Simako Hotel POS - Database Initialization Script

echo "=========================================="
echo "Simako Hotel POS - Database Setup"
echo "=========================================="

# Check if PostgreSQL is installed
if ! command -v psql &> /dev/null; then
    echo "PostgreSQL is not installed. Please install PostgreSQL first."
    exit 1
fi

# Database credentials
DB_USER="user"
DB_PASSWORD="password"
DB_NAME="simako_hotel_pos"
DB_HOST="localhost"
DB_PORT="5432"

echo "Creating database '$DB_NAME'..."

# Create database
PGPASSWORD=$DB_PASSWORD psql -h $DB_HOST -p $DB_PORT -U $DB_USER -c "CREATE DATABASE $DB_NAME;" 2>/dev/null

if [ $? -eq 0 ]; then
    echo "✓ Database '$DB_NAME' created successfully"
else
    echo "Database may already exist, continuing..."
fi

# Insert sample data
echo "Inserting sample data..."

PGPASSWORD=$DB_PASSWORD psql -h $DB_HOST -p $DB_PORT -U $DB_USER -d $DB_NAME << EOF

-- Insert sample menu categories
INSERT INTO menu_categories (name, description, is_active) VALUES
('Appetizers', 'Starters and small plates', true),
('Main Courses', 'Entrees and main dishes', true),
('Desserts', 'Sweet treats and desserts', true),
('Beverages', 'Drinks and beverages', true)
ON CONFLICT DO NOTHING;

-- Insert sample menu items
INSERT INTO menu_items (category_id, name, description, price, is_available) VALUES
((SELECT id FROM menu_categories WHERE name='Appetizers'), 'Caesar Salad', 'Fresh caesar salad with croutons', 8.99, true),
((SELECT id FROM menu_categories WHERE name='Main Courses'), 'Grilled Steak', 'Premium grilled steak with vegetables', 24.99, true),
((SELECT id FROM menu_categories WHERE name='Main Courses'), 'Salmon Fillet', 'Fresh salmon with herbs', 22.99, true),
((SELECT id FROM menu_categories WHERE name='Desserts'), 'Chocolate Cake', 'Delicious chocolate cake', 6.99, true),
((SELECT id FROM menu_categories WHERE name='Beverages'), 'House Wine', 'Red wine glass', 5.99, true)
ON CONFLICT DO NOTHING;

-- Insert sample rooms
INSERT INTO rooms (room_number, room_type, floor, price_per_night, status) VALUES
('101', 'Standard', 1, 99.99, 'available'),
('102', 'Standard', 1, 99.99, 'available'),
('201', 'Deluxe', 2, 149.99, 'available'),
('202', 'Deluxe', 2, 149.99, 'available'),
('301', 'Suite', 3, 249.99, 'available')
ON CONFLICT DO NOTHING;

-- Insert sample inventory items
INSERT INTO inventory (item_name, quantity, unit, reorder_level, supplier_name) VALUES
('Flour', 50, 'kg', 10, 'Local Supplier'),
('Sugar', 30, 'kg', 5, 'Local Supplier'),
('Chicken Breast', 25, 'kg', 10, 'Meat Supplier'),
('Salmon Fillet', 15, 'kg', 8, 'Fish Supplier'),
('Olive Oil', 20, 'liters', 5, 'Oil Supplier')
ON CONFLICT DO NOTHING;

EOF

if [ $? -eq 0 ]; then
    echo "✓ Sample data inserted successfully"
else
    echo "⚠ Warning: Could not insert sample data"
fi

echo ""
echo "=========================================="
echo "Database setup complete!"
echo "=========================================="
echo ""
echo "Next steps:"
echo "1. Start the backend: cd backend && npm install && npm run dev"
echo "2. Start the frontend: cd frontend && npm install && npm start"
echo "3. Login with: admin / password123"
echo ""
