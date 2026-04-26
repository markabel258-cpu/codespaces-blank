const express = require('express');
const reportController = require('../controllers/reportController');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

router.get('/sales', authMiddleware, reportController.getSalesReport);
router.get('/inventory', authMiddleware, reportController.getInventoryReport);
router.get('/guests', authMiddleware, reportController.getGuestReport);
router.get('/menu-popularity', authMiddleware, reportController.getMenuPopularity);
router.get('/dashboard', authMiddleware, reportController.getDashboardStats);

module.exports = router;
