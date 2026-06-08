import { useState } from "react";

export default function ChatInput({ onSend }) {
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    onSend(input);
    setInput("");
  };

  return (
  <div className="flex space-x-2 mt-6 mx-4">
    <input
      type="text"
      value={input}
      onChange={(e) => setInput(e.target.value)}
      placeholder="Type your message..."
      className="flex-1 px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-gray-200"
    />

    <button
      onClick={handleSend}
      className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
    >
      Send
    </button>
  </div>
);
}
