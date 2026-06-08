import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Title,
  Tooltip,
  Legend
);

export default function MoodChart({ entries = [] }) {
  const moodScale = {
    Unspecified: 0,
    Sad: 1,
    Neutral: 2,
    Happy: 3,
    Excited: 4,
  };

  const data = {
    labels: [...entries].reverse().map((e) => e.date),

    datasets: [
      {
        label: "Mood Trend",
        data: [...entries]
          .reverse()
          .map((e) => moodScale[e.mood] || 0),

        borderColor: "#6366F1",
        backgroundColor: "#6366F1",
        tension: 0.3,
      },
    ],
  };

  const options = {
    responsive: true,

    plugins: {
      legend: {
        display: true,
      },

      title: {
        display: true,
        text: "Mood Trend Over Time",
      },
    },

    scales: {
      y: {
        min: 0,
        max: 4,

        ticks: {
          stepSize: 1,

          callback: (value) => {
            const labels = [
              "None",
              "Sad",
              "Neutral",
              "Happy",
              "Excited",
            ];

            return labels[value];
          },
        },
      },
    },
  };

  return (
    <section className="mt-12">
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-6">
        Mood Trend
      </h3>

      <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-md">
        <Line data={data} options={options} />
      </div>
    </section>
  );
}