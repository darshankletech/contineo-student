const AnalyticsCard = ({ average, totalStudents, gradeDistribution }) => {
  const totalWithGrades = gradeDistribution 
    ? Object.values(gradeDistribution).reduce((a, b) => a + b, 0)
    : 0;

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Class Statistics</h3>
      
      <div className="grid grid-cols-2 gap-4">
        {/* Class Average */}
        <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-lg p-4 text-white">
          <p className="text-sm opacity-80">Class Average</p>
          <p className="text-3xl font-bold">{average || 0}</p>
          <p className="text-xs opacity-70">out of 100</p>
        </div>

        {/* Total Students */}
        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-lg p-4 text-white">
          <p className="text-sm opacity-80">Total Students</p>
          <p className="text-3xl font-bold">{totalStudents || 0}</p>
          <p className="text-xs opacity-70">with marks</p>
        </div>
      </div>

      {/* Grade Breakdown */}
      {gradeDistribution && totalWithGrades > 0 && (
        <div className="mt-4">
          <p className="text-sm font-medium text-gray-700 mb-2">Grade Breakdown</p>
          <div className="grid grid-cols-6 gap-2">
            {['S', 'A', 'B', 'C', 'D', 'F'].map(grade => (
              <div key={grade} className="text-center">
                <div className={`
                  rounded-lg py-2 font-semibold text-sm
                  ${grade === 'S' ? 'bg-purple-100 text-purple-700' : ''}
                  ${grade === 'A' ? 'bg-green-100 text-green-700' : ''}
                  ${grade === 'B' ? 'bg-blue-100 text-blue-700' : ''}
                  ${grade === 'C' ? 'bg-yellow-100 text-yellow-700' : ''}
                  ${grade === 'D' ? 'bg-orange-100 text-orange-700' : ''}
                  ${grade === 'F' ? 'bg-red-100 text-red-700' : ''}
                `}>
                  <span className="block text-lg">{gradeDistribution[grade] || 0}</span>
                  <span className="block text-xs">{grade}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AnalyticsCard;
