const express = require('express');
const staffController = require('../controllers/staffController');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

const router = express.Router();

router.get('/', authMiddleware, staffController.getAllStaff);
router.get('/:id', authMiddleware, staffController.getStaffById);
router.get('/role/:role', authMiddleware, staffController.getStaffByRole);
router.put('/:id', authMiddleware, roleMiddleware(['admin']), staffController.updateStaff);
router.delete('/:id', authMiddleware, roleMiddleware(['admin']), staffController.deactivateStaff);

module.exports = router;
