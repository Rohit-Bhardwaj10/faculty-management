const router = require('express').Router();
const {
  listAnnouncements,
  createAnnouncement,
  deleteAnnouncement,
} = require('../controllers/announcement.controller');
const { authenticate, authorize } = require('../middleware/auth');

router.get('/', authenticate, listAnnouncements);
router.post('/', authenticate, authorize('admin', 'head'), createAnnouncement);
router.delete('/:id', authenticate, authorize('admin'), deleteAnnouncement);

module.exports = router;

