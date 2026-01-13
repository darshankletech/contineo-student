const express = require('express');
const router = express.Router();
const Marks = require('../models/Marks');
const { protect } = require('../middleware/auth');
const { checkRole } = require('../middleware/role');
const mongoose = require('mongoose');

// @route   GET /api/analytics/:courseId
// @desc    Get analytics for a course (average, grade distribution)
// @access  Private (Faculty only)
router.get('/:courseId', protect, checkRole('faculty'), async (req, res) => {
  try {
    const courseId = new mongoose.Types.ObjectId(req.params.courseId);

    // Get class average
    const averageResult = await Marks.aggregate([
      { $match: { courseId: courseId } },
      { 
        $group: { 
          _id: null, 
          average: { $avg: '$marks' },
          totalStudents: { $sum: 1 }
        } 
      }
    ]);

    // Get grade distribution
    const gradeDistribution = await Marks.aggregate([
      { $match: { courseId: courseId } },
      { 
        $group: { 
          _id: '$grade', 
          count: { $sum: 1 } 
        } 
      }
    ]);

    // Format grade distribution into an object
    const grades = { S: 0, A: 0, B: 0, C: 0, D: 0, F: 0 };
    gradeDistribution.forEach(item => {
      if (item._id && grades.hasOwnProperty(item._id)) {
        grades[item._id] = item.count;
      }
    });

    res.json({
      average: averageResult.length > 0 ? Math.round(averageResult[0].average * 100) / 100 : 0,
      totalStudents: averageResult.length > 0 ? averageResult[0].totalStudents : 0,
      gradeDistribution: grades
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
