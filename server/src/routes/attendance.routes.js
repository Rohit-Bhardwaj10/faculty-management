const router = require('express').Router();
const { markAttendance, getAttendance, updateAttendance } = require('../controllers/attendance.controller');
const { authenticate, authorize } = require('../middleware/auth');

router.use(authenticate);

router.post('/', authorize('faculty', 'admin', 'head'), markAttendance);
router.get('/', authorize('admin', 'head', 'faculty'), getAttendance);
router.put('/:id', authorize('faculty', 'admin', 'head'), updateAttendance);

module.exports = router;

