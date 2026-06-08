import { useState } from "react";
import MessageBubble from "./MessageBubble";
import { getRandomAvatar } from "./AvatarGenerator";
import ModerationAlert from "./ModerationAlert";

export default function ChatRoom({ room }) {
  const [messages, setMessages] = useState([
    { from: "peer", text: "Welcome to the room!", avatar: getRandomAvatar() },
  ]);
  const [input, setInput] = useState("");
  const [alert, setAlert] = useState(null);

  const handleSend = () => {
    if (!input.trim()) return;

    // Simple moderation check
    if (input.toLowerCase().includes("badword")) {
      setAlert("Inappropriate language detected.");
      setInput("");
      return;
    }

    setMessages([...messages, { from: "you", text: input }]);
    setInput("");
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 h-96 flex flex-col">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">
        {room.name}
      </h3>
      <div className="flex-1 overflow-y-auto space-y-2 mb-4">
        {messages.map((msg, index) => (
          <MessageBubble key={index} from={msg.from} text={msg.text} avatar={msg.avatar} />
        ))}
      </div>
      {alert && <ModerationAlert message={alert} />}
      <div className="flex space-x-2 mt-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Share your thoughts..."
          className="flex-1 px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-gray-200"
        />
        <button
          onClick={handleSend}
          className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
        >
          Send
        </button>
      </div>
    </div>
  );
}
