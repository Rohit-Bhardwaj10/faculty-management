const Slot = require('../models/Slot');

const listSlots = async (req, res, next) => {
  try {
    const query = {};
    if (req.query.faculty) {
      query.faculty = req.query.faculty;
    }
    const slots = await Slot.find(query)
      .populate('course', 'title code')
      .populate('faculty', 'name email');
    res.json(slots);
  } catch (error) {
    next(error);
  }
};

const createSlot = async (req, res, next) => {
  try {
    const slot = await Slot.create(req.body);
    await slot.populate('course', 'title code');
    await slot.populate('faculty', 'name email');
    res.status(201).json(slot);
  } catch (error) {
    next(error);
  }
};

const updateSlot = async (req, res, next) => {
  try {
    const slot = await Slot.findByIdAndUpdate(req.params.id, req.body, { new: true })
      .populate('course', 'title code')
      .populate('faculty', 'name email');
    if (!slot) {
      return res.status(404).json({ message: 'Slot not found' });
    }
    res.json(slot);
  } catch (error) {
    next(error);
  }
};

const deleteSlot = async (req, res, next) => {
  try {
    await Slot.findByIdAndDelete(req.params.id);
    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

module.exports = {
  listSlots,
  createSlot,
  updateSlot,
  deleteSlot,
};

