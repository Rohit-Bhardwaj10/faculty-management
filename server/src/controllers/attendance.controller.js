const Attendance = require('../models/Attendance');

const markAttendance = async (req, res, next) => {
  try {
    const { slot, course, faculty, date, present, notes } = req.body;
    const attendance = await Attendance.findOneAndUpdate(
      { slot, date },
      { slot, course, faculty, date, present: present ?? true, notes },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    )
      .populate('course', 'title code')
      .populate('faculty', 'name email')
      .populate('slot');
    res.status(201).json(attendance);
  } catch (error) {
    next(error);
  }
};

const updateAttendance = async (req, res, next) => {
  try {
    const { present, notes } = req.body;
    const attendance = await Attendance.findByIdAndUpdate(
      req.params.id,
      { present, notes },
      { new: true }
    )
      .populate('course', 'title code')
      .populate('faculty', 'name email')
      .populate('slot');
    if (!attendance) {
      return res.status(404).json({ message: 'Attendance record not found' });
    }
    res.json(attendance);
  } catch (error) {
    next(error);
  }
};

const getAttendance = async (req, res, next) => {
  try {
    const query = {};
    ['faculty', 'course', 'slot'].forEach((key) => {
      if (req.query[key]) query[key] = req.query[key];
    });
    if (req.query.date) {
      const date = new Date(req.query.date);
      const startOfDay = new Date(date.setHours(0, 0, 0, 0));
      const endOfDay = new Date(date.setHours(23, 59, 59, 999));
      query.date = { $gte: startOfDay, $lte: endOfDay };
    }
    const records = await Attendance.find(query)
      .populate('course', 'title code')
      .populate('faculty', 'name email')
      .populate('slot');
    res.json(records);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  markAttendance,
  getAttendance,
  updateAttendance,
};

