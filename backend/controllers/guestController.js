const pool = require('../database/connection');

exports.getAllGuests = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM guests WHERE is_active = true ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getGuestById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM guests WHERE id = $1', [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Guest not found' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createGuest = async (req, res) => {
  try {
    const { first_name, last_name, email, phone, room_number, check_in_date, check_out_date } = req.body;

    const result = await pool.query(
      'INSERT INTO guests (first_name, last_name, email, phone, room_number, check_in_date, check_out_date) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *',
      [first_name, last_name, email, phone, room_number, check_in_date, check_out_date]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateGuest = async (req, res) => {
  try {
    const { id } = req.params;
    const { first_name, last_name, email, phone, room_number, check_out_date } = req.body;

    const result = await pool.query(
      'UPDATE guests SET first_name = $1, last_name = $2, email = $3, phone = $4, room_number = $5, check_out_date = $6 WHERE id = $7 RETURNING *',
      [first_name, last_name, email, phone, room_number, check_out_date, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Guest not found' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteGuest = async (req, res) => {
  try {
    const { id } = req.params;
    
    await pool.query('UPDATE guests SET is_active = false WHERE id = $1', [id]);
    res.json({ message: 'Guest deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
