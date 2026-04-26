const pool = require('../database/connection');

exports.getAllInventory = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM inventory ORDER BY item_name');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateInventory = async (req, res) => {
  try {
    const { id } = req.params;
    const { quantity, unit, reorder_level, supplier_name } = req.body;

    const result = await pool.query(
      'UPDATE inventory SET quantity = $1, unit = $2, reorder_level = $3, supplier_name = $4, last_updated = CURRENT_TIMESTAMP WHERE id = $5 RETURNING *',
      [quantity, unit, reorder_level, supplier_name, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Inventory item not found' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createInventoryItem = async (req, res) => {
  try {
    const { item_name, quantity, unit, reorder_level, supplier_name } = req.body;

    const result = await pool.query(
      'INSERT INTO inventory (item_name, quantity, unit, reorder_level, supplier_name) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [item_name, quantity, unit, reorder_level, supplier_name]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getLowStockItems = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM inventory WHERE quantity <= reorder_level ORDER BY quantity'
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteInventoryItem = async (req, res) => {
  try {
    const { id } = req.params;
    
    await pool.query('DELETE FROM inventory WHERE id = $1', [id]);
    res.json({ message: 'Inventory item deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
