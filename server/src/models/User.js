const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    role: {
      type: String,
      enum: ['admin', 'faculty', 'head'],
      default: 'faculty',
    },
    department: { type: mongoose.Schema.Types.ObjectId, ref: 'Department' },
    phone: String,
    designation: String,
    qualifications: String,
    photoUrl: String,
    dateJoined: Date,
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', UserSchema);

