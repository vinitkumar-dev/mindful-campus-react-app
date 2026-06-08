export default function MessageBubble({ from, text, avatar }) {
  const isUser = from === "you";
  return (
    <div className={`flex items-start mb-2 ${isUser ? "justify-end" : "justify-start"}`}>
      {!isUser && <span className="mr-2">{avatar}</span>}
      <div
        className={`p-3 rounded-lg max-w-xs ${
          isUser
            ? "bg-indigo-600 text-white"
            : "bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200"
        }`}
      >
        {text}
      </div>
    </div>
  );
}
