export default function ReportExport() {
  const handleExport = () => {
    alert("Report exported successfully!");
  };

  return (
    <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">
      <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-4">
        Export Reports
      </h2>
      <button
        onClick={handleExport}
        className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
      >
        Export Data
      </button>
    </div>
  );
}
