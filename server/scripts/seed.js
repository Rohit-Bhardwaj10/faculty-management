require('dotenv').config();
const bcrypt = require('bcrypt');
const mongoose = require('mongoose');
const connectDB = require('../src/config/db');
const User = require('../src/models/User');
const Department = require('../src/models/Department');
const Course = require('../src/models/Course');

const seed = async () => {
  await connectDB();

  await Promise.all([User.deleteMany({}), Department.deleteMany({}), Course.deleteMany({})]);

  const adminPassword = await bcrypt.hash('admin123', 10);
  const admin = await User.create({
    name: 'Admin User',
    email: 'admin@example.com',
    passwordHash: adminPassword,
    role: 'admin',
  });

  const cs = await Department.create({ name: 'Computer Science', code: 'CSE' });
  const math = await Department.create({ name: 'Mathematics', code: 'MAT' });

  const facultyPassword = await bcrypt.hash('faculty123', 10);
  const faculty = await User.create({
    name: 'Jane Faculty',
    email: 'faculty@example.com',
    passwordHash: facultyPassword,
    role: 'faculty',
    department: cs._id,
  });

  await Course.create({
    title: 'Data Structures',
    code: 'CSE201',
    department: cs._id,
    assignedFaculty: faculty._id,
  });

  console.log('Seed data inserted');
  mongoose.connection.close();
};

seed().catch((err) => {
  console.error(err);
  mongoose.connection.close();
});

