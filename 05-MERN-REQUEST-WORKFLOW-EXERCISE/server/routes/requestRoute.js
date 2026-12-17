const router = require('express').Router();
const requests = require('../controller/requestController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');
const customer = authorizeRoles('USER');
const admin = authorizeRoles('ADMIN');

router.post('/', protect, customer, requests.create);
router.get('/my', protect, customer, requests.mine);
router.get('/', protect, admin, requests.all);
router.get('/:id', protect, requests.read);
router.patch('/:id', protect, requests.edit);
router.patch('/:id/submit', protect, requests.submit);
router.delete('/:id', protect, requests.discard);
router.patch('/:id/cancel', protect, requests.cancel);
router.patch('/:id/status', protect, admin, requests.decide);
module.exports = router;
