const router = require('express').Router();
const { register, login } = require('../controllers/auth.controller');
const { authenticate, authorize } = require('../middleware/auth');

router.post('/login', login);
router.post('/register', authenticate, authorize('admin'), register);

module.exports = router;

