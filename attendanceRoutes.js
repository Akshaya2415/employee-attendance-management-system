// backend/routes/attendanceRoutes.js
const express = require('express');
const router = express.Router();

const {
  markAttendance,
  getAttendanceByUser,
  getAllAttendance
} = require('../controllers/attendanceController');

const auth = require('../middleware/authMiddleware'); // DO NOT call it here, just require

// Protected route to mark attendance
router.post('/mark', auth, markAttendance);

// Get attendance for a single user (protected)
router.get('/user/:userId', auth, getAttendanceByUser);

// Get all attendance (protected)
router.get('/', auth, getAllAttendance);

module.exports = router;