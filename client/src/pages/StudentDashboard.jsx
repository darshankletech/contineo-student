import { useState, useEffect } from 'react';
import api from '../services/api';

const StudentDashboard = () => {
  const [courses, setCourses] = useState([]);
  const [marks, setMarks] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [coursesRes, marksRes] = await Promise.all([
        api.get('/courses'),
        api.get('/marks/my-marks')
      ]);
      setCourses(coursesRes.data);
      setMarks(marksRes.data);
    } catch (err) {
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  };

  const getGradeBadgeColor = (grade) => {
    const colors = {
      'S': 'from-purple-500 to-purple-600',
      'A': 'from-green-500 to-green-600',
      'B': 'from-blue-500 to-blue-600',
      'C': 'from-yellow-500 to-yellow-600',
      'D': 'from-orange-500 to-orange-600',
      'F': 'from-red-500 to-red-600'
    };
    return colors[grade] || 'from-gray-500 to-gray-600';
  };

  const getGradeDescription = (grade) => {
    const descriptions = {
      'S': 'Outstanding',
      'A': 'Excellent',
      'B': 'Very Good',
      'C': 'Good',
      'D': 'Satisfactory',
      'F': 'Fail'
    };
    return descriptions[grade] || '';
  };

  const filteredMarks = selectedCourse === 'all' 
    ? marks 
    : marks.filter(m => m.courseId?._id === selectedCourse);

  // Calculate overall statistics
  const totalMarks = marks.reduce((sum, m) => sum + m.marks, 0);
  const averageMarks = marks.length > 0 ? (totalMarks / marks.length).toFixed(2) : 0;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">My Academic Performance</h1>

      {/* Overall Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl p-6 text-white shadow-lg">
          <p className="text-sm opacity-80">Courses Enrolled</p>
          <p className="text-4xl font-bold">{marks.length}</p>
          <p className="text-xs opacity-70 mt-1">with marks recorded</p>
        </div>
        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl p-6 text-white shadow-lg">
          <p className="text-sm opacity-80">Average Marks</p>
          <p className="text-4xl font-bold">{averageMarks}</p>
          <p className="text-xs opacity-70 mt-1">across all courses</p>
        </div>
        <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl p-6 text-white shadow-lg">
          <p className="text-sm opacity-80">Total Marks</p>
          <p className="text-4xl font-bold">{totalMarks}</p>
          <p className="text-xs opacity-70 mt-1">out of {marks.length * 100}</p>
        </div>
      </div>

      {/* Course Filter Tabs */}
      <div className="mb-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8 overflow-x-auto">
            <button
              onClick={() => setSelectedCourse('all')}
              className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                selectedCourse === 'all'
                  ? 'border-indigo-500 text-indigo-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              All Courses
            </button>
            {courses.map(course => (
              <button
                key={course._id}
                onClick={() => setSelectedCourse(course._id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                  selectedCourse === course._id
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {course.courseCode}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Marks Cards */}
      {filteredMarks.length === 0 ? (
        <div className="bg-gray-50 rounded-lg p-8 text-center">
          <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <h3 className="mt-2 text-sm font-medium text-gray-900">No marks available</h3>
          <p className="mt-1 text-sm text-gray-500">
            {selectedCourse === 'all' 
              ? 'Your marks will appear here once your faculty uploads them.'
              : 'No marks recorded for this course yet.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMarks.map(mark => (
            <div key={mark._id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              {/* Course Header */}
              <div className="bg-gray-50 px-6 py-4 border-b">
                <p className="text-xs text-gray-500 uppercase tracking-wider">
                  {mark.courseId?.courseCode}
                </p>
                <h3 className="text-lg font-semibold text-gray-900">
                  {mark.courseId?.courseName}
                </h3>
              </div>

              {/* Marks & Grade */}
              <div className="p-6">
                <div className="flex items-center justify-between">
                  {/* Marks */}
                  <div>
                    <p className="text-sm text-gray-500">Marks Obtained</p>
                    <p className="text-3xl font-bold text-gray-900">
                      {mark.marks}
                      <span className="text-lg text-gray-400 font-normal">/100</span>
                    </p>
                  </div>

                  {/* Grade Badge */}
                  <div className={`bg-gradient-to-br ${getGradeBadgeColor(mark.grade)} rounded-full w-16 h-16 flex flex-col items-center justify-center text-white shadow-lg`}>
                    <span className="text-2xl font-bold">{mark.grade}</span>
                  </div>
                </div>

                {/* Grade Description */}
                <div className="mt-4 pt-4 border-t">
                  <p className="text-sm text-gray-600">
                    Performance: <span className="font-medium">{getGradeDescription(mark.grade)}</span>
                  </p>
                  {/* Progress Bar */}
                  <div className="mt-2 bg-gray-200 rounded-full h-2">
                    <div 
                      className={`bg-gradient-to-r ${getGradeBadgeColor(mark.grade)} h-2 rounded-full transition-all`}
                      style={{ width: `${mark.marks}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Grade Scale Reference */}
      <div className="mt-8 bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Grade Scale Reference</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { grade: 'S', range: '90-100', desc: 'Outstanding', color: 'bg-purple-100 text-purple-700 border-purple-200' },
            { grade: 'A', range: '80-89', desc: 'Excellent', color: 'bg-green-100 text-green-700 border-green-200' },
            { grade: 'B', range: '70-79', desc: 'Very Good', color: 'bg-blue-100 text-blue-700 border-blue-200' },
            { grade: 'C', range: '60-69', desc: 'Good', color: 'bg-yellow-100 text-yellow-700 border-yellow-200' },
            { grade: 'D', range: '50-59', desc: 'Satisfactory', color: 'bg-orange-100 text-orange-700 border-orange-200' },
            { grade: 'F', range: '0-49', desc: 'Fail', color: 'bg-red-100 text-red-700 border-red-200' }
          ].map(item => (
            <div key={item.grade} className={`rounded-lg border p-3 text-center ${item.color}`}>
              <span className="text-2xl font-bold">{item.grade}</span>
              <p className="text-xs mt-1">{item.range}</p>
              <p className="text-xs opacity-75">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
