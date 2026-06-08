import { useState } from "react";
import ChatWindow from "./ChatWindow";
import ChatInput from "./ChatInput";
import QuickActions from "./QuickActions";
import EscalationBanner from "./EscalationBanner";

export default function ChatbotPage() {
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hello! How are you feeling today?" },
  ]);

  // Handle sending a new message
  const handleSend = (text) => {
    const newMessage = { from: "user", text };
    setMessages((prev) => [...prev, newMessage]);

    // Simulate bot reply (replace with API call later)
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { from: "bot", text: `You said: "${text}". Let's work through that.` },
      ]);
    }, 500);
  };

  // Handle quick action selection
  const handleQuickAction = (action) => {
    handleSend(action);
  };

  return (
    <main className="pt-24 pb-12 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-6">
          AI Chatbot Companion
        </h1>

        {/* Escalation Banner */}
        <EscalationBanner />

        {/* Chat Window */}
        <ChatWindow messages={messages} />

        {/* Quick Actions */}
        <QuickActions onSelect={handleQuickAction} />

        {/* Chat Input */}
        <ChatInput onSend={handleSend} />
      </div>
    </main>
  );
}
