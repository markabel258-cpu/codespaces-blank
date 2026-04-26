const express = require('express');
const roomController = require('../controllers/roomController');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

router.get('/', authMiddleware, roomController.getAllRooms);
router.get('/available', authMiddleware, roomController.getAvailableRooms);
router.get('/:id', authMiddleware, roomController.getRoomById);
router.put('/:id', authMiddleware, roomController.updateRoomStatus);

module.exports = router;
