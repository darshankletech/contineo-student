const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { protect } = require('../middleware/auth');
const { checkRole } = require('../middleware/role');

// @route   GET /api/users/students
// @desc    Get all students (for faculty dropdown)
// @access  Private (Faculty only)
router.get('/students', protect, checkRole('faculty'), async (req, res) => {
  try {
    const students = await User.find({ role: 'student' }).select('_id name email');
    res.json(students);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   GET /api/users/search
// @desc    Search student by email (for faculty)
// @access  Private (Faculty only)
router.get('/search', protect, checkRole('faculty'), async (req, res) => {
  try {
    const { email } = req.query;
    
    if (!email) {
      return res.status(400).json({ message: 'Please provide an email to search' });
    }

    const student = await User.findOne({ 
      email: { $regex: email, $options: 'i' },
      role: 'student'
    }).select('_id name email');

    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.json(student);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
