const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const pool = require('../database/connection');

exports.processPayment = async (req, res) => {
  try {
    const { order_id, guest_id, amount, payment_method, token } = req.body;

    if (payment_method === 'stripe' && token) {
      const charge = await stripe.charges.create({
        amount: Math.round(amount * 100),
        currency: 'usd',
        source: token,
        description: `Payment for order ${order_id}`
      });

      const result = await pool.query(
        'INSERT INTO payments (order_id, guest_id, amount, payment_method, transaction_id) VALUES ($1, $2, $3, $4, $5) RETURNING *',
        [order_id, guest_id, amount, payment_method, charge.id]
      );

      // Update order payment status
      await pool.query('UPDATE orders SET payment_status = $1 WHERE id = $2', ['paid', order_id]);

      res.status(201).json(result.rows[0]);
    } else if (payment_method === 'cash') {
      const result = await pool.query(
        'INSERT INTO payments (order_id, guest_id, amount, payment_method) VALUES ($1, $2, $3, $4) RETURNING *',
        [order_id, guest_id, amount, payment_method]
      );

      await pool.query('UPDATE orders SET payment_status = $1 WHERE id = $2', ['paid', order_id]);
      res.status(201).json(result.rows[0]);
    } else {
      res.status(400).json({ error: 'Invalid payment method' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getPaymentHistory = async (req, res) => {
  try {
    const { guest_id } = req.params;
    
    const result = await pool.query(
      'SELECT * FROM payments WHERE guest_id = $1 ORDER BY created_at DESC',
      [guest_id]
    );

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.refundPayment = async (req, res) => {
  try {
    const { payment_id } = req.params;

    const paymentResult = await pool.query('SELECT * FROM payments WHERE id = $1', [payment_id]);

    if (paymentResult.rows.length === 0) {
      return res.status(404).json({ error: 'Payment not found' });
    }

    const payment = paymentResult.rows[0];

    if (payment.transaction_id && payment.payment_method === 'stripe') {
      await stripe.refunds.create({
        charge: payment.transaction_id
      });
    }

    await pool.query('UPDATE payments SET payment_status = $1 WHERE id = $2', ['refunded', payment_id]);

    res.json({ message: 'Payment refunded successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
