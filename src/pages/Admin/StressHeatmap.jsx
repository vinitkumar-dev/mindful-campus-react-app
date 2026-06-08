export default function StressHeatmap({ data = [] }) {
  return (
    <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md mb-6">
      <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-4">
        Stress Heatmap
      </h2>
      <div className="grid grid-cols-5 gap-2">
        {data.map((level, i) => (
          <div
            key={i}
            className={`h-16 rounded ${
              level > 75
                ? "bg-red-500"
                : level > 50
                ? "bg-yellow-400"
                : "bg-green-400"
            }`}
          ></div>
        ))}
      </div>
    </div>
  );
}
