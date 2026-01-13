import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const GradeChart = ({ gradeDistribution }) => {
  const data = {
    labels: ['S', 'A', 'B', 'C', 'D', 'F'],
    datasets: [
      {
        label: 'Number of Students',
        data: [
          gradeDistribution?.S || 0,
          gradeDistribution?.A || 0,
          gradeDistribution?.B || 0,
          gradeDistribution?.C || 0,
          gradeDistribution?.D || 0,
          gradeDistribution?.F || 0
        ],
        backgroundColor: [
          'rgba(147, 51, 234, 0.7)',   // Purple for S
          'rgba(34, 197, 94, 0.7)',    // Green for A
          'rgba(59, 130, 246, 0.7)',   // Blue for B
          'rgba(234, 179, 8, 0.7)',    // Yellow for C
          'rgba(249, 115, 22, 0.7)',   // Orange for D
          'rgba(239, 68, 68, 0.7)'     // Red for F
        ],
        borderColor: [
          'rgba(147, 51, 234, 1)',
          'rgba(34, 197, 94, 1)',
          'rgba(59, 130, 246, 1)',
          'rgba(234, 179, 8, 1)',
          'rgba(249, 115, 22, 1)',
          'rgba(239, 68, 68, 1)'
        ],
        borderWidth: 2,
        borderRadius: 8
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      title: {
        display: true,
        text: 'Grade Distribution',
        font: {
          size: 16,
          weight: 'bold'
        },
        color: '#374151'
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleFont: { size: 14 },
        bodyFont: { size: 13 },
        padding: 12,
        callbacks: {
          label: function(context) {
            return `Students: ${context.raw}`;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1,
          font: { size: 12 }
        },
        grid: {
          color: 'rgba(0, 0, 0, 0.05)'
        }
      },
      x: {
        ticks: {
          font: { size: 14, weight: 'bold' }
        },
        grid: {
          display: false
        }
      }
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="h-64">
        <Bar data={data} options={options} />
      </div>
      
      {/* Grade Legend */}
      <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
        <div className="flex items-center">
          <span className="w-3 h-3 bg-purple-500 rounded mr-2"></span>
          <span>S: ≥90</span>
        </div>
        <div className="flex items-center">
          <span className="w-3 h-3 bg-green-500 rounded mr-2"></span>
          <span>A: 80-89</span>
        </div>
        <div className="flex items-center">
          <span className="w-3 h-3 bg-blue-500 rounded mr-2"></span>
          <span>B: 70-79</span>
        </div>
        <div className="flex items-center">
          <span className="w-3 h-3 bg-yellow-500 rounded mr-2"></span>
          <span>C: 60-69</span>
        </div>
        <div className="flex items-center">
          <span className="w-3 h-3 bg-orange-500 rounded mr-2"></span>
          <span>D: 50-59</span>
        </div>
        <div className="flex items-center">
          <span className="w-3 h-3 bg-red-500 rounded mr-2"></span>
          <span>F: &lt;50</span>
        </div>
      </div>
    </div>
  );
};

export default GradeChart;
