const router = require('express').Router();
const users = require('../controller/userController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const admin = [protect, authorizeRoles('ADMIN')];
router.get('/', ...admin, users.list);
router.get('/:id', ...admin, users.get);
router.get('/:id/requests', ...admin, users.requests);
router.delete('/:id', ...admin, users.remove);

module.exports = router;
