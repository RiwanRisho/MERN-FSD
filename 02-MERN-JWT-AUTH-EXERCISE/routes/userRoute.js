const router = require('express').Router();
const users = require('../controller/userController');
const { protect, authorizeRoles, ownProfileOrAdmin, rejectUserRoleChange } = require('../middleware/authMiddleware');

router.get('/', protect, authorizeRoles('ADMIN'), users.list);
router.get('/:id', protect, ownProfileOrAdmin, users.get);
router.patch('/:id', protect, ownProfileOrAdmin, rejectUserRoleChange, users.update);
router.delete('/:id', protect, authorizeRoles('ADMIN'), users.remove);

module.exports = router;
