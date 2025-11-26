const bcrypt = require('bcrypt');
const User = require('../models/User');

const listUsers = async (req, res, next) => {
  try {
    const users = await User.find().populate('department');
    res.json(users);
  } catch (error) {
    next(error);
  }
};

const getUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).populate('department');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    next(error);
  }
};

const createUser = async (req, res, next) => {
  try {
    const { name, email, password, role, department, ...rest } = req.body;
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: 'Email already exists' });
    }
    const passwordHash = await bcrypt.hash(password || 'changeme', 10);
    const user = await User.create({
      name,
      email,
      passwordHash,
      role: role || 'faculty',
      department,
      ...rest,
    });
    res.status(201).json(user);
  } catch (error) {
    next(error);
  }
};

const updateUser = async (req, res, next) => {
  try {
    // Non-admin users can only update their own profile
    if (req.user.role !== 'admin' && req.params.id !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only update your own profile' });
    }

    const { password, role, ...body } = req.body;
    
    // Only admin can change role
    if (role && req.user.role !== 'admin') {
      delete body.role;
    } else if (role) {
      body.role = role;
    }

    if (password) {
      body.passwordHash = await bcrypt.hash(password, 10);
    }
    
    const user = await User.findByIdAndUpdate(req.params.id, body, { new: true }).populate('department');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    next(error);
  }
};

const deleteUser = async (req, res, next) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

module.exports = {
  listUsers,
  getUser,
  createUser,
  updateUser,
  deleteUser,
};

