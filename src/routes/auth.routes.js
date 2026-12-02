const router = require('express').Router();
const authController = require('../controllers/auth.controller');
const { authenticate } = require('../mw/auth.mw');

const requireAdmin = (req, res, next) => {
    if (req.user?.role !== 'admin') {
        return res.status(403).json({ message: 'Admin jogosultság szükséges.' });
    }
    next();
};

router.post('/register', authController.register);
router.post(
    '/admin/register',
    authenticate,
    requireAdmin,
    authController.registerAdmin
);
router.post('/login', authController.login);
router.get('/me', authenticate, authController.me);

module.exports = router;