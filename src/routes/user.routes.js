const router = require('express').Router();
const userController = require('../controllers/user.controller');
const { authenticate, authorize } = require('../mw/auth.mw');

router.use(authenticate);

router.get('/', authorize('admin'), userController.list);
router.get('/:id', authorize('admin'), userController.get);
router.post('/', authorize('admin'), userController.create);
router.delete('/:id', authorize('admin'), userController.remove);
router.put('/:id', userController.update);

module.exports = router;