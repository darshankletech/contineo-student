const mongoose = require('mongoose');

const marksSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Please add student ID']
  },
  courseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course',
    required: [true, 'Please add course ID']
  },
  marks: {
    type: Number,
    required: [true, 'Please add marks'],
    min: [0, 'Marks cannot be less than 0'],
    max: [100, 'Marks cannot be more than 100']
  },
  grade: {
    type: String,
    enum: ['S', 'A', 'B', 'C', 'D', 'F']
  }
}, {
  timestamps: true
});

// Calculate grade before saving
// Grade calculation: S>=90, A>=80, B>=70, C>=60, D>=50, F<50
marksSchema.pre('save', function(next) {
  const marks = this.marks;
  
  if (marks >= 90) {
    this.grade = 'S';
  } else if (marks >= 80) {
    this.grade = 'A';
  } else if (marks >= 70) {
    this.grade = 'B';
  } else if (marks >= 60) {
    this.grade = 'C';
  } else if (marks >= 50) {
    this.grade = 'D';
  } else {
    this.grade = 'F';
  }
  
  next();
});

// Compound index to ensure one mark entry per student per course
marksSchema.index({ studentId: 1, courseId: 1 }, { unique: true });

module.exports = mongoose.model('Marks', marksSchema);
