export default function JournalHistory({ entries = [] }) {
  const moodEmoji = {
    Sad: "😢",
    Neutral: "😐",
    Happy: "😊",
    Excited: "🤩",
    Unspecified: "❓",
  };

  if (!entries.length) {
    return (
      <div className="mt-8 p-6 bg-gray-100 dark:bg-gray-800 rounded-lg shadow-md text-center">
        <p className="text-gray-600 dark:text-gray-300">
          No journal entries yet. Start writing to see your history here!
        </p>
      </div>
    );
  }

  return (
    <section className="mt-8">
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-6">
        Journal History
      </h3>

      <div className="space-y-4">
        {entries.map((entry) => (
          <div
            key={entry.id}
            className="p-4 bg-white dark:bg-gray-900 rounded-lg shadow-md"
          >
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {entry.date}
              </span>

              <span className="text-lg">
                {moodEmoji[entry.mood]}
              </span>
            </div>

            <p className="text-gray-700 dark:text-gray-200">
              {entry.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}