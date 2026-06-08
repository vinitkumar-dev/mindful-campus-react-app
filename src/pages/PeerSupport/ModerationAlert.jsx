export default function ModerationAlert({ message }) {
  return (
    <div className="mt-4 p-3 bg-red-100 dark:bg-red-800 text-red-700 dark:text-red-200 rounded-lg">
      ⚠️ Moderation Alert: {message}
    </div>
  );
}
