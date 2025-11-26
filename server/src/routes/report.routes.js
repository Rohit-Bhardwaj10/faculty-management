const router = require('express').Router();
const { exportFaculty, exportAttendance } = require('../controllers/report.controller');
const { authenticate, authorize } = require('../middleware/auth');

router.use(authenticate, authorize('admin', 'head'));

router.get('/faculty', exportFaculty);
router.get('/attendance', exportAttendance);

module.exports = router;

