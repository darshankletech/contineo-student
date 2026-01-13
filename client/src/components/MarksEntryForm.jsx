import { useState, useEffect } from 'react';
import api from '../services/api';

const MarksEntryForm = ({ courses, selectedCourse, onMarkAdded }) => {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({
    studentId: '',
    courseId: selectedCourse || '',
    marks: ''
  });
  const [searchEmail, setSearchEmail] = useState('');
  const [searchResult, setSearchResult] = useState(null);
  const [searchError, setSearchError] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchStudents();
  }, []);

  useEffect(() => {
    setFormData(prev => ({ ...prev, courseId: selectedCourse }));
  }, [selectedCourse]);

  const fetchStudents = async () => {
    try {
      const response = await api.get('/users/students');
      setStudents(response.data);
    } catch (err) {
      console.error('Error fetching students:', err);
    }
  };

  const handleSearch = async () => {
    if (!searchEmail.trim()) {
      setSearchError('Please enter an email to search');
      return;
    }

    setSearchError('');
    setSearchResult(null);

    try {
      const response = await api.get(`/users/search?email=${searchEmail}`);
      setSearchResult(response.data);
      setFormData(prev => ({ ...prev, studentId: response.data._id }));
    } catch (err) {
      setSearchError(err.response?.data?.message || 'Student not found');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
    setSuccess('');

    // Clear search result if selecting from dropdown
    if (name === 'studentId' && value !== searchResult?._id) {
      setSearchResult(null);
      setSearchEmail('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.studentId || !formData.courseId || formData.marks === '') {
      setError('Please fill all fields');
      return;
    }

    const marksValue = parseInt(formData.marks);
    if (isNaN(marksValue) || marksValue < 0 || marksValue > 100) {
      setError('Marks must be between 0 and 100');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      await api.post('/marks', {
        studentId: formData.studentId,
        courseId: formData.courseId,
        marks: marksValue
      });

      setSuccess('Marks added successfully!');
      setFormData(prev => ({ ...prev, studentId: '', marks: '' }));
      setSearchEmail('');
      setSearchResult(null);
      
      if (onMarkAdded) {
        onMarkAdded();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Error adding marks');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Add Marks</h3>

      {error && (
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-md text-sm">
          {error}
        </div>
      )}

      {success && (
        <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded-md text-sm">
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Course Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Course
          </label>
          <select
            name="courseId"
            value={formData.courseId}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
          >
            <option value="">Select Course</option>
            {courses.map(course => (
              <option key={course._id} value={course._id}>
                {course.courseCode} - {course.courseName}
              </option>
            ))}
          </select>
        </div>

        {/* Student Selection - Dropdown */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Select Student from List
          </label>
          <select
            name="studentId"
            value={formData.studentId}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
          >
            <option value="">Select Student</option>
            {students.map(student => (
              <option key={student._id} value={student._id}>
                {student.name} ({student.email})
              </option>
            ))}
          </select>
        </div>

        {/* Student Search by Email */}
        <div className="border-t pt-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Or Search by Email
          </label>
          <div className="flex space-x-2">
            <input
              type="email"
              value={searchEmail}
              onChange={(e) => {
                setSearchEmail(e.target.value);
                setSearchError('');
              }}
              placeholder="Enter student email"
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
            <button
              type="button"
              onClick={handleSearch}
              className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors"
            >
              Search
            </button>
          </div>
          {searchError && (
            <p className="mt-1 text-sm text-red-500">{searchError}</p>
          )}
          {searchResult && (
            <div className="mt-2 p-2 bg-green-50 border border-green-200 rounded-md">
              <p className="text-sm text-green-700">
                Found: <strong>{searchResult.name}</strong> ({searchResult.email})
              </p>
            </div>
          )}
        </div>

        {/* Marks Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Marks (0-100)
          </label>
          <input
            type="number"
            name="marks"
            value={formData.marks}
            onChange={handleChange}
            min="0"
            max="100"
            placeholder="Enter marks"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-2 px-4 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? 'Adding...' : 'Add Marks'}
        </button>
      </form>
    </div>
  );
};

export default MarksEntryForm;
