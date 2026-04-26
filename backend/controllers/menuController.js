const pool = require('../database/connection');

exports.getAllMenuItems = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT m.*, c.name as category_name
      FROM menu_items m
      LEFT JOIN menu_categories c ON m.category_id = c.id
      WHERE m.is_active = true
      ORDER BY m.category_id, m.name
    `);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getMenuItemsByCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;
    
    const result = await pool.query(
      'SELECT * FROM menu_items WHERE category_id = $1 AND is_active = true',
      [categoryId]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllCategories = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM menu_categories WHERE is_active = true');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createMenuItem = async (req, res) => {
  try {
    const { category_id, name, description, price, image_url } = req.body;

    const result = await pool.query(
      'INSERT INTO menu_items (category_id, name, description, price, image_url) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [category_id, name, description, price, image_url]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateMenuItem = async (req, res) => {
  try {
    const { id } = req.params;
    const { category_id, name, description, price, is_available } = req.body;

    const result = await pool.query(
      'UPDATE menu_items SET category_id = $1, name = $2, description = $3, price = $4, is_available = $5 WHERE id = $6 RETURNING *',
      [category_id, name, description, price, is_available, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Menu item not found' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteMenuItem = async (req, res) => {
  try {
    const { id } = req.params;
    
    await pool.query('UPDATE menu_items SET is_active = false WHERE id = $1', [id]);
    res.json({ message: 'Menu item deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
