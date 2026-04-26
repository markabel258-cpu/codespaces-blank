const pool = require('../database/connection');

exports.getSalesReport = async (req, res) => {
  try {
    const { start_date, end_date } = req.query;

    let query = `
      SELECT 
        DATE(o.created_at) as date,
        COUNT(o.id) as total_orders,
        SUM(o.total_amount) as total_revenue,
        AVG(o.total_amount) as average_order_value
      FROM orders o
      WHERE o.payment_status = 'paid'
    `;

    const params = [];

    if (start_date) {
      query += ` AND o.created_at >= $${params.length + 1}`;
      params.push(start_date);
    }

    if (end_date) {
      query += ` AND o.created_at <= $${params.length + 1}`;
      params.push(end_date);
    }

    query += ` GROUP BY DATE(o.created_at) ORDER BY date DESC`;

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getInventoryReport = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        item_name,
        quantity,
        unit,
        reorder_level,
        CASE 
          WHEN quantity <= reorder_level THEN 'Low Stock'
          ELSE 'In Stock'
        END as stock_status
      FROM inventory
      ORDER BY stock_status, quantity
    `);

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getGuestReport = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        id,
        CONCAT(first_name, ' ', last_name) as guest_name,
        email,
        phone,
        room_number,
        total_spent,
        check_in_date,
        check_out_date
      FROM guests
      WHERE is_active = true
      ORDER BY total_spent DESC
    `);

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getMenuPopularity = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        m.id,
        m.name,
        COUNT(oi.id) as times_ordered,
        SUM(oi.total_price) as total_revenue,
        c.name as category
      FROM menu_items m
      LEFT JOIN order_items oi ON m.id = oi.menu_item_id
      LEFT JOIN menu_categories c ON m.category_id = c.id
      GROUP BY m.id, m.name, c.name
      ORDER BY times_ordered DESC
    `);

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getDashboardStats = async (req, res) => {
  try {
    const todayRevenue = await pool.query(`
      SELECT COALESCE(SUM(total_amount), 0) as revenue
      FROM orders
      WHERE DATE(created_at) = CURRENT_DATE AND payment_status = 'paid'
    `);

    const totalGuests = await pool.query(`
      SELECT COUNT(*) as count
      FROM guests
      WHERE is_active = true
    `);

    const pendingOrders = await pool.query(`
      SELECT COUNT(*) as count
      FROM orders
      WHERE status IN ('pending', 'preparing')
    `);

    const lowStockItems = await pool.query(`
      SELECT COUNT(*) as count
      FROM inventory
      WHERE quantity <= reorder_level
    `);

    res.json({
      today_revenue: todayRevenue.rows[0].revenue,
      total_guests: totalGuests.rows[0].count,
      pending_orders: pendingOrders.rows[0].count,
      low_stock_items: lowStockItems.rows[0].count
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
