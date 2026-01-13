import { useState, useEffect } from 'react';

const EditMarksModal = ({ isOpen, onClose, markData, onSave }) => {
  const [marks, setMarks] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (markData) {
      setMarks(markData.marks.toString());
    }
  }, [markData]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const marksValue = parseInt(marks);
    if (isNaN(marksValue) || marksValue < 0 || marksValue > 100) {
      setError('Marks must be between 0 and 100');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await onSave(markData._id, marksValue);
      onClose();
    } catch (err) {
      setError(err.message || 'Error updating marks');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-white rounded-lg shadow-xl max-w-md w-full p-6 transform transition-all">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">
              Edit Marks
            </h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-500"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Student Info */}
          {markData && (
            <div className="mb-4 p-3 bg-gray-50 rounded-md">
              <p className="text-sm text-gray-600">
                <span className="font-medium">Student:</span> {markData.studentId?.name}
              </p>
              <p className="text-sm text-gray-600">
                <span className="font-medium">Email:</span> {markData.studentId?.email}
              </p>
              <p className="text-sm text-gray-600">
                <span className="font-medium">Course:</span> {markData.courseId?.courseName}
              </p>
              <p className="text-sm text-gray-600">
                <span className="font-medium">Current Grade:</span> {markData.grade}
              </p>
            </div>
          )}

          {error && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-md text-sm">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Marks (0-100)
              </label>
              <input
                type="number"
                value={marks}
                onChange={(e) => {
                  setMarks(e.target.value);
                  setError('');
                }}
                min="0"
                max="100"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="Enter new marks"
                autoFocus
              />
            </div>

            {/* Actions */}
            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {loading ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditMarksModal;
