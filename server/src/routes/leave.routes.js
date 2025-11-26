const router = require('express').Router();
const { applyLeave, listLeaves, updateLeaveStatus } = require('../controllers/leave.controller');
const { authenticate, authorize } = require('../middleware/auth');

router.use(authenticate);

router.post('/', authorize('faculty', 'admin', 'head'), applyLeave);
router.get('/', authorize('admin', 'head', 'faculty'), listLeaves);
router.put('/:id', authorize('admin', 'head'), updateLeaveStatus);

module.exports = router;

