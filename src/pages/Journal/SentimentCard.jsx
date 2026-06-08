export default function SentimentCard({ sentiment }) {
  if (!sentiment) return null;

  return (
    <div className="mt-6 p-6 bg-indigo-50 dark:bg-gray-800 rounded-lg shadow-md">
      <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-2">
        Sentiment Analysis
      </h3>

      <p className="text-gray-700 dark:text-gray-200">
        {sentiment}
      </p>
    </div>
  );
}