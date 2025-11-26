const mongoose = require('mongoose');

const AttendanceSchema = new mongoose.Schema(
  {
    slot: { type: mongoose.Schema.Types.ObjectId, ref: 'Slot' },
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course' },
    faculty: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    date: { type: Date, required: true },
    present: { type: Boolean, default: true },
    notes: String,
  },
  { timestamps: true }
);

AttendanceSchema.index({ faculty: 1, date: 1 });

module.exports = mongoose.model('Attendance', AttendanceSchema);

