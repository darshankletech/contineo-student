const express = require('express');
const router = express.Router();
const Marks = require('../models/Marks');
const User = require('../models/User');
const { protect } = require('../middleware/auth');
const { checkRole } = require('../middleware/role');

// @route   POST /api/marks
// @desc    Add marks for a student (single entry)
// @access  Private (Faculty only)
router.post('/', protect, checkRole('faculty'), async (req, res) => {
  try {
    const { studentId, courseId, marks } = req.body;

    // Validate student exists and is a student
    const student = await User.findOne({ _id: studentId, role: 'student' });
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    // Check if marks already exist for this student-course combination
    const existingMarks = await Marks.findOne({ studentId, courseId });
    if (existingMarks) {
      return res.status(400).json({ 
        message: 'Marks already exist for this student in this course. Use update instead.' 
      });
    }

    const newMarks = await Marks.create({
      studentId,
      courseId,
      marks
    });

    // Populate student details before sending response
    await newMarks.populate('studentId', 'name email');
    await newMarks.populate('courseId', 'courseCode courseName');

    res.status(201).json(newMarks);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   PUT /api/marks/:id
// @desc    Update marks for a student
// @access  Private (Faculty only)
router.put('/:id', protect, checkRole('faculty'), async (req, res) => {
  try {
    const { marks } = req.body;

    let marksRecord = await Marks.findById(req.params.id);
    if (!marksRecord) {
      return res.status(404).json({ message: 'Marks record not found' });
    }

    marksRecord.marks = marks;
    await marksRecord.save(); // This will trigger the pre-save hook to recalculate grade

    await marksRecord.populate('studentId', 'name email');
    await marksRecord.populate('courseId', 'courseCode courseName');

    res.json(marksRecord);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   GET /api/marks/my-marks
// @desc    Get marks for logged in student
// @access  Private (Student only)
router.get('/my-marks', protect, checkRole('student'), async (req, res) => {
  try {
    const marks = await Marks.find({ studentId: req.user._id })
      .populate('courseId', 'courseCode courseName');
    
    res.json(marks);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   GET /api/marks/course/:courseId
// @desc    Get all marks for a course
// @access  Private (Faculty only)
router.get('/course/:courseId', protect, checkRole('faculty'), async (req, res) => {
  try {
    const marks = await Marks.find({ courseId: req.params.courseId })
      .populate('studentId', 'name email')
      .populate('courseId', 'courseCode courseName');
    
    res.json(marks);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
