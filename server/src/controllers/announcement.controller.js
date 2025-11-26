const Announcement = require('../models/Announcement');

const listAnnouncements = async (req, res, next) => {
  try {
    const query =
      req.user && req.user.role
        ? { $or: [{ roles: { $size: 0 } }, { roles: req.user.role }] }
        : {};
    const announcements = await Announcement.find(query).sort({ createdAt: -1 });
    res.json(announcements);
  } catch (error) {
    next(error);
  }
};

const createAnnouncement = async (req, res, next) => {
  try {
    const announcement = await Announcement.create({
      ...req.body,
      author: req.user._id,
    });
    res.status(201).json(announcement);
  } catch (error) {
    next(error);
  }
};

const deleteAnnouncement = async (req, res, next) => {
  try {
    await Announcement.findByIdAndDelete(req.params.id);
    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

module.exports = {
  listAnnouncements,
  createAnnouncement,
  deleteAnnouncement,
};

