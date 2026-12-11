const router = require('express').Router();
const c = require('../controller/userController');
router.route('/').post(c.addUser).get(c.getAllUsers);
router.route('/:id').get(c.getAUser).patch(c.updateUser).delete(c.deleteUser);
module.exports = router;
