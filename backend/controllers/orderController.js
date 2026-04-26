const pool = require('../database/connection');

exports.getAllOrders = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT o.*, g.first_name, g.last_name, u.username
      FROM orders o
      LEFT JOIN guests g ON o.guest_id = g.id
      LEFT JOIN users u ON o.created_by = u.id
      ORDER BY o.created_at DESC
    `);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createOrder = async (req, res) => {
  try {
    const { guest_id, order_type, items } = req.body;
    const created_by = req.user.id;

    const orderResult = await pool.query(
      'INSERT INTO orders (guest_id, order_type, created_by) VALUES ($1, $2, $3) RETURNING *',
      [guest_id, order_type, created_by]
    );

    const order = orderResult.rows[0];
    let totalAmount = 0;

    // Add items to order
    for (const item of items) {
      const menuResult = await pool.query('SELECT price FROM menu_items WHERE id = $1', [item.menu_item_id]);
      const unitPrice = menuResult.rows[0].price;
      const itemTotal = unitPrice * item.quantity;
      totalAmount += itemTotal;

      await pool.query(
        'INSERT INTO order_items (order_id, menu_item_id, quantity, unit_price, total_price) VALUES ($1, $2, $3, $4, $5)',
        [order.id, item.menu_item_id, item.quantity, unitPrice, itemTotal]
      );
    }

    // Update order total
    await pool.query('UPDATE orders SET total_amount = $1 WHERE id = $2', [totalAmount, order.id]);

    res.status(201).json({ ...order, total_amount: totalAmount });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const result = await pool.query(
      'UPDATE orders SET status = $1 WHERE id = $2 RETURNING *',
      [status, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getOrderDetails = async (req, res) => {
  try {
    const { id } = req.params;
    
    const orderResult = await pool.query('SELECT * FROM orders WHERE id = $1', [id]);
    if (orderResult.rows.length === 0) {
      return res.status(404).json({ error: 'Order not found' });
    }

    const itemsResult = await pool.query(
      'SELECT oi.*, m.name FROM order_items oi JOIN menu_items m ON oi.menu_item_id = m.id WHERE oi.order_id = $1',
      [id]
    );

    res.json({ ...orderResult.rows[0], items: itemsResult.rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
