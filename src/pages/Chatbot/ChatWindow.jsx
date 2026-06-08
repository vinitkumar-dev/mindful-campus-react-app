export default function ChatWindow({ messages = [] }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 h-96 overflow-y-auto mb-4">
      {messages.map((msg, index) => (
        <div
          key={index}
          className={`p-3 rounded-lg max-w-xs mb-2 ${
            msg.from === "user"
              ? "bg-indigo-600 text-white self-end ml-auto"
              : "bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 self-start"
          }`}
        >
          {msg.text}
        </div>
      ))}
    </div>
  );
}
