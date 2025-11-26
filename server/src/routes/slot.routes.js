const router = require('express').Router();
const { listSlots, createSlot, updateSlot, deleteSlot } = require('../controllers/slot.controller');
const { authenticate, authorize } = require('../middleware/auth');

router.use(authenticate);

router.get('/', listSlots);
router.post('/', authorize('admin', 'head'), createSlot);
router.put('/:id', authorize('admin', 'head'), updateSlot);
router.delete('/:id', authorize('admin'), deleteSlot);

module.exports = router;

