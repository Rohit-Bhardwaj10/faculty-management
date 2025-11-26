const Course = require('../models/Course');

const listCourses = async (req, res, next) => {
  try {
    const courses = await Course.find()
      .populate('department', 'name code')
      .populate('assignedFaculty', 'name email');
    res.json(courses);
  } catch (error) {
    next(error);
  }
};

const createCourse = async (req, res, next) => {
  try {
    const course = await Course.create(req.body);
    res.status(201).json(course);
  } catch (error) {
    next(error);
  }
};

const updateCourse = async (req, res, next) => {
  try {
    const course = await Course.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }
    res.json(course);
  } catch (error) {
    next(error);
  }
};

const deleteCourse = async (req, res, next) => {
  try {
    await Course.findByIdAndDelete(req.params.id);
    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

const assignFaculty = async (req, res, next) => {
  try {
    const { facultyId } = req.body;
    const course = await Course.findByIdAndUpdate(
      req.params.id,
      { assignedFaculty: facultyId },
      { new: true }
    ).populate('assignedFaculty', 'name email');
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }
    res.json(course);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  listCourses,
  createCourse,
  updateCourse,
  deleteCourse,
  assignFaculty,
};

