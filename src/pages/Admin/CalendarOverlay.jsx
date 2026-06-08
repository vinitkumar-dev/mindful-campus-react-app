export default function CalendarOverlay({ events = [] }) {
  return (
    <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md mb-6">
      <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-4">
        Calendar Overlay
      </h2>
      <ul className="space-y-2">
        {events.map((e, i) => (
          <li key={i} className="text-gray-800 dark:text-gray-100">
            {e.date} — {e.title}
          </li>
        ))}
      </ul>
    </div>
  );
}
