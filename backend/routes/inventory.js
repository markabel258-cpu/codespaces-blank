const express = require('express');
const inventoryController = require('../controllers/inventoryController');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

router.get('/', authMiddleware, inventoryController.getAllInventory);
router.get('/low-stock', authMiddleware, inventoryController.getLowStockItems);
router.post('/', authMiddleware, inventoryController.createInventoryItem);
router.put('/:id', authMiddleware, inventoryController.updateInventory);
router.delete('/:id', authMiddleware, inventoryController.deleteInventoryItem);

module.exports = router;
