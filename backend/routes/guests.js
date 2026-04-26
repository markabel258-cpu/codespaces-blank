const express = require('express');
const guestController = require('../controllers/guestController');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

router.get('/', authMiddleware, guestController.getAllGuests);
router.get('/:id', authMiddleware, guestController.getGuestById);
router.post('/', authMiddleware, guestController.createGuest);
router.put('/:id', authMiddleware, guestController.updateGuest);
router.delete('/:id', authMiddleware, guestController.deleteGuest);

module.exports = router;
