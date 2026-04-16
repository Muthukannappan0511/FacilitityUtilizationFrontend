import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

export default function UtilizationChart({ data }) {
  const chartData = {
    labels: data.labels,
    datasets: [
      {
        label: "Usage Hours",
        data: data.values,
        backgroundColor: "#000",
        borderRadius: 6,
        barThickness: 32,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false, // ✅ IMPORTANT
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: "Hours",
        },
      },
      x: {
        title: {
          display: true,
          text: "Days",
        },
      },
    },
  };

  return (
    <div style={{ height: "300px" }}> {/* ✅ LIMIT HEIGHT */}
      <Bar data={chartData} options={options} />
    </div>
  );
}