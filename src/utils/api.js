export async function fetchBotReply(userMessage) {
  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: userMessage }),
    });

    const data = await response.json();
    return data.reply; // backend should return { reply: "..." }
  } catch (error) {
    console.error("Error fetching bot reply:", error);
    return "Sorry, I couldn’t process that right now.";
  }
}
