export default function QuickActions({ onSelect }) {
  const actions = [
    "Suggest a breathing exercise",
    "Give me a motivational quote",
    "Help me focus for exams",
  ];

  return (
    <div className="flex space-x-3 mt-4">
      {actions.map((action, index) => (
        <button
          key={index}
          onClick={() => onSelect(action)}
          className="px-3 py-2 bg-gray-200 dark:bg-gray-700 rounded-md text-sm hover:bg-indigo-100 dark:hover:bg-indigo-600"
        >
          {action}
        </button>
      ))}
    </div>
  );
}
