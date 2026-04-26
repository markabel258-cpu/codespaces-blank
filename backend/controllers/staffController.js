const pool = require('../database/connection');

exports.getAllStaff = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, username, email, first_name, last_name, role, is_active, created_at FROM users WHERE is_active = true ORDER BY first_name'
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getStaffById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const result = await pool.query(
      'SELECT id, username, email, first_name, last_name, role, is_active, created_at FROM users WHERE id = $1',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Staff member not found' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateStaff = async (req, res) => {
  try {
    const { id } = req.params;
    const { email, first_name, last_name, role, phone } = req.body;

    const result = await pool.query(
      'UPDATE users SET email = $1, first_name = $2, last_name = $3, role = $4, phone = $5 WHERE id = $6 RETURNING id, username, email, first_name, last_name, role, is_active',
      [email, first_name, last_name, role, phone, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Staff member not found' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deactivateStaff = async (req, res) => {
  try {
    const { id } = req.params;
    
    await pool.query('UPDATE users SET is_active = false WHERE id = $1', [id]);
    res.json({ message: 'Staff member deactivated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getStaffByRole = async (req, res) => {
  try {
    const { role } = req.params;
    
    const result = await pool.query(
      'SELECT id, username, email, first_name, last_name, role FROM users WHERE role = $1 AND is_active = true',
      [role]
    );

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
