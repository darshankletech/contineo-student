import { useState, useEffect } from 'react';
import api from '../services/api';
import MarksEntryForm from '../components/MarksEntryForm';
import MarksTable from '../components/MarksTable';
import EditMarksModal from '../components/EditMarksModal';
import GradeChart from '../components/GradeChart';
import AnalyticsCard from '../components/AnalyticsCard';

const FacultyDashboard = () => {
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState('');
  const [marks, setMarks] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editModal, setEditModal] = useState({ isOpen: false, data: null });

  useEffect(() => {
    fetchCourses();
  }, []);

  useEffect(() => {
    if (selectedCourse) {
      fetchMarks();
      fetchAnalytics();
    }
  }, [selectedCourse]);

  const fetchCourses = async () => {
    try {
      const response = await api.get('/courses');
      setCourses(response.data);
      if (response.data.length > 0) {
        setSelectedCourse(response.data[0]._id);
      }
    } catch (err) {
      console.error('Error fetching courses:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchMarks = async () => {
    try {
      const response = await api.get(`/marks/course/${selectedCourse}`);
      setMarks(response.data);
    } catch (err) {
      console.error('Error fetching marks:', err);
    }
  };

  const fetchAnalytics = async () => {
    try {
      const response = await api.get(`/analytics/${selectedCourse}`);
      setAnalytics(response.data);
    } catch (err) {
      console.error('Error fetching analytics:', err);
    }
  };

  const handleMarkAdded = () => {
    fetchMarks();
    fetchAnalytics();
  };

  const handleEdit = (mark) => {
    setEditModal({ isOpen: true, data: mark });
  };

  const handleSaveEdit = async (markId, newMarks) => {
    await api.put(`/marks/${markId}`, { marks: newMarks });
    fetchMarks();
    fetchAnalytics();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (courses.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
          <h2 className="text-xl font-semibold text-yellow-800 mb-2">No Courses Available</h2>
          <p className="text-yellow-700">
            Please add courses to the database using MongoDB Compass first.
          </p>
          <div className="mt-4 text-left bg-white rounded-md p-4 text-sm">
            <p className="font-medium mb-2">Add these documents to the 'courses' collection:</p>
            <pre className="bg-gray-100 p-3 rounded overflow-x-auto">
{`{ "courseCode": "CS101", "courseName": "Web Technology" }
{ "courseCode": "CS102", "courseName": "Database Systems" }
{ "courseCode": "CS103", "courseName": "Data Structures" }`}
            </pre>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Faculty Dashboard</h1>

      {/* Course Tabs */}
      <div className="mb-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            {courses.map(course => (
              <button
                key={course._id}
                onClick={() => setSelectedCourse(course._id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  selectedCourse === course._id
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {course.courseCode} - {course.courseName}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Entry Form */}
        <div className="lg:col-span-1">
          <MarksEntryForm
            courses={courses}
            selectedCourse={selectedCourse}
            onMarkAdded={handleMarkAdded}
          />
        </div>

        {/* Right Column - Analytics */}
        <div className="lg:col-span-2 space-y-6">
          {/* Analytics Cards */}
          <AnalyticsCard
            average={analytics?.average}
            totalStudents={analytics?.totalStudents}
            gradeDistribution={analytics?.gradeDistribution}
          />

          {/* Grade Chart */}
          <GradeChart gradeDistribution={analytics?.gradeDistribution} />
        </div>
      </div>

      {/* Marks Table */}
      <div className="mt-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Student Marks</h2>
        <MarksTable marks={marks} onEdit={handleEdit} />
      </div>

      {/* Edit Modal */}
      <EditMarksModal
        isOpen={editModal.isOpen}
        onClose={() => setEditModal({ isOpen: false, data: null })}
        markData={editModal.data}
        onSave={handleSaveEdit}
      />
    </div>
  );
};

export default FacultyDashboard;
