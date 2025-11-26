const router = require('express').Router();
const {
  listCourses,
  createCourse,
  updateCourse,
  deleteCourse,
  assignFaculty,
} = require('../controllers/course.controller');
const { authenticate, authorize } = require('../middleware/auth');

router.use(authenticate);

router.get('/', listCourses);
router.post('/', authorize('admin', 'head'), createCourse);
router.put('/:id', authorize('admin', 'head'), updateCourse);
router.delete('/:id', authorize('admin'), deleteCourse);
router.post('/:id/assign', authorize('admin', 'head'), assignFaculty);

module.exports = router;

