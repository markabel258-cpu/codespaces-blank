const express = require('express');
const paymentController = require('../controllers/paymentController');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

router.post('/', authMiddleware, paymentController.processPayment);
router.get('/history/:guest_id', authMiddleware, paymentController.getPaymentHistory);
router.post('/:payment_id/refund', authMiddleware, paymentController.refundPayment);

module.exports = router;
