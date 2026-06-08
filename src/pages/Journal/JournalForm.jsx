import { useState } from "react";

export default function JournalForm({ onSave, mood }) {
  const [entry, setEntry] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!entry.trim()) return;

    const newEntry = {
      id: Date.now(),
      date: new Date().toLocaleDateString(),
      mood: mood || "Unspecified",
      text: entry,
    };

    onSave(newEntry);
    setEntry("");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <textarea
        value={entry}
        onChange={(e) => setEntry(e.target.value)}
        placeholder="Write about your day..."
        className="w-full h-32 p-4 border rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 dark:bg-gray-800 dark:text-gray-200"
      />

      <button
        type="submit"
        className="px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition"
      >
        Save Entry
      </button>
    </form>
  );
}