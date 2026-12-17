const router = require('express').Router();
const requests = require('../controller/requestController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

router.post('/', protect, authorizeRoles('USER'), requests.create);
router.get('/my', protect, authorizeRoles('USER'), requests.mine);
router.get('/', protect, authorizeRoles('ADMIN'), requests.list);
router.get('/:id', protect, requests.get);
router.patch('/:id', protect, requests.edit);
router.patch('/:id/cancel', protect, requests.cancel);
router.patch('/:id/status', protect, authorizeRoles('ADMIN'), requests.decide);

module.exports = router;
