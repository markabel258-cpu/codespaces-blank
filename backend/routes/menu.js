const express = require('express');
const menuController = require('../controllers/menuController');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

router.get('/categories', menuController.getAllCategories);
router.get('/items', menuController.getAllMenuItems);
router.get('/category/:categoryId', menuController.getMenuItemsByCategory);
router.post('/items', authMiddleware, menuController.createMenuItem);
router.put('/items/:id', authMiddleware, menuController.updateMenuItem);
router.delete('/items/:id', authMiddleware, menuController.deleteMenuItem);

module.exports = router;
