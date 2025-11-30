// backend/controllers/attendanceController.js
const Attendance = require('../models/Attendance');

async function markAttendance(req, res) {
  try {
    // req.user is set by auth middleware
    const userId = req.user && req.user.id;
    const { status } = req.body;

    if (!userId) return res.status(401).json({ message: 'Not authenticated' });
    if (!status) return res.status(400).json({ message: 'Missing fields' });

    const today = new Date().toISOString().split('T')[0];

    const existing = await Attendance.findOne({ userId, date: today });
    if (existing) return res.status(400).json({ message: 'Attendance already marked' });

    const attendance = new Attendance({
      userId,
      date: today,
      status,
      checkInTime: new Date().toLocaleTimeString(),
      totalHours: 0
    });

    await attendance.save();
    return res.status(200).json({ message: 'Attendance marked successfully' });
  } catch (err) {
    console.error('markAttendance error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
}

async function getAttendanceByUser(req, res) {
  try {
    const userId = req.params.userId;
    const records = await Attendance.find({ userId }).sort({ date: -1 });
    return res.json(records);
  } catch (err) {
    console.error('getAttendanceByUser error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
}

async function getAllAttendance(req, res) {
  try {
    const records = await Attendance.find().sort({ date: -1 });
    return res.json(records);
  } catch (err) {
    console.error('getAllAttendance error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
}

module.exports = {
  markAttendance,
  getAttendanceByUser,
  getAllAttendance
};