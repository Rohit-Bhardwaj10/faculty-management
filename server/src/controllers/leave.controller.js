const Leave = require('../models/Leave');

const applyLeave = async (req, res, next) => {
  try {
    const leave = await Leave.create({
      faculty: req.user._id,
      ...req.body,
    });
    res.status(201).json(leave);
  } catch (error) {
    next(error);
  }
};

const listLeaves = async (req, res, next) => {
  try {
    const query = {};
    if (req.user.role === 'faculty') {
      query.faculty = req.user._id;
    } else if (req.query.faculty) {
      query.faculty = req.query.faculty;
    }
    if (req.query.status) {
      query.status = req.query.status;
    }
    const leaves = await Leave.find(query).populate('faculty', 'name email');
    res.json(leaves);
  } catch (error) {
    next(error);
  }
};

const updateLeaveStatus = async (req, res, next) => {
  try {
    const leave = await Leave.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (!leave) {
      return res.status(404).json({ message: 'Leave not found' });
    }
    res.json(leave);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  applyLeave,
  listLeaves,
  updateLeaveStatus,
};

