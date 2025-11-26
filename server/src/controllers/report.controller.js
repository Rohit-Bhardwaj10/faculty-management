const { Parser } = require('json2csv');
const User = require('../models/User');
const Attendance = require('../models/Attendance');

const exportFaculty = async (req, res, next) => {
  try {
    const users = await User.find({ role: { $ne: 'admin' } }).populate('department', 'name code');
    const data = users.map((u) => ({
      name: u.name,
      email: u.email,
      role: u.role,
      department: u.department?.name || '',
      phone: u.phone || '',
    }));
    const parser = new Parser();
    const csv = parser.parse(data);
    res.header('Content-Type', 'text/csv');
    res.attachment('faculty.csv');
    return res.send(csv);
  } catch (error) {
    next(error);
  }
};

const exportAttendance = async (req, res, next) => {
  try {
    const records = await Attendance.find()
      .populate('faculty', 'name email')
      .populate('course', 'title code');
    const data = records.map((r) => ({
      faculty: r.faculty?.name,
      course: r.course?.title,
      date: r.date.toISOString().split('T')[0],
      present: r.present ? 'Yes' : 'No',
    }));
    const parser = new Parser();
    const csv = parser.parse(data);
    res.header('Content-Type', 'text/csv');
    res.attachment('attendance.csv');
    return res.send(csv);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  exportFaculty,
  exportAttendance,
};

