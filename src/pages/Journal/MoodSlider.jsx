export default function MoodSlider({
  onMoodSelect,
  selectedMood,
}) {
  const moods = [
    { emoji: "😢", label: "Sad" },
    { emoji: "😐", label: "Neutral" },
    { emoji: "😊", label: "Happy" },
    { emoji: "🤩", label: "Excited" },
  ];

  return (
    <section className="mb-8">
      <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-4">
        How are you feeling today?
      </h2>

      <div className="flex flex-wrap gap-4">
        {moods.map((mood) => (
          <button
            key={mood.label}
            onClick={() => onMoodSelect(mood.label)}
            className={`flex flex-col items-center p-4 rounded-lg shadow-md transition-all
              ${
                selectedMood === mood.label
                  ? "bg-indigo-600 text-white scale-105"
                  : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300"
              }
            `}
          >
            <span className="text-3xl mb-2">{mood.emoji}</span>
            <span>{mood.label}</span>
          </button>
        ))}
      </div>
    </section>
  );
}