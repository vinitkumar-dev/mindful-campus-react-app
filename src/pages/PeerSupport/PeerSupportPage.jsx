import { useState } from "react";
import ChatRoomList from "./ChatRoomList";
import ChatRoom from "./ChatRoom";
import MessageBubble from "./MessageBubble";
import { getRandomAvatar } from "./AvatarGenerator";
import ModerationAlert from "./ModerationAlert";

export default function PeerSupportPage() {
  const [rooms] = useState([
    { name: "Exam Stress Circle" },
    { name: "Daily Motivation" },
    { name: "Anxiety Support" },
  ]);
  const [activeRoom, setActiveRoom] = useState(null);
  const [messages, setMessages] = useState([]);
  const [alert, setAlert] = useState(null);

  const handleJoinRoom = (room) => {
    setActiveRoom(room);
    setMessages([
      { from: "peer", text: `Welcome to ${room.name}!`, avatar: getRandomAvatar() },
    ]);
    setAlert(null);
  };

  const handleSendMessage = (text) => {
    if (!text.trim()) return;

    // Simple moderation check
    if (text.toLowerCase().includes("badword")) {
      setAlert("Inappropriate language detected.");
      return;
    }

    const newMsg = { from: "you", text, avatar: getRandomAvatar() };
    setMessages((prev) => [...prev, newMsg]);
  };

  return (
    <main className="pt-24 pb-12 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="max-w-5xl mx-auto px-6">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-8">
          Peer Support Circles
        </h1>

        {!activeRoom ? (
          <ChatRoomList rooms={rooms} onJoin={handleJoinRoom} />
        ) : (
          <div>
            <ChatRoom
              room={activeRoom}
              messages={messages}
              onSend={handleSendMessage}
            />
            {alert && <ModerationAlert message={alert} />}
          </div>
        )}
      </div>
    </main>
  );
}
