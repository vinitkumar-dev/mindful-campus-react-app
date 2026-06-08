import { useEffect, useState } from "react";

import MoodSlider from "./MoodSlider";
import JournalForm from "./JournalForm";
import JournalHistory from "./JournalHistory";
import MoodChart from "./MoodChart";
import SentimentCard from "./SentimentCard";

export default function JournalPage() {
  const [selectedMood, setSelectedMood] = useState(null);

  const [entries, setEntries] = useState(() => {
    const saved = localStorage.getItem("journalEntries");
    return saved ? JSON.parse(saved) : [];
  });

  const [sentiment, setSentiment] = useState("");

  useEffect(() => {
    localStorage.setItem(
      "journalEntries",
      JSON.stringify(entries)
    );
  }, [entries]);

  const analyzeSentiment = (text) => {
    const positiveWords = [
      "happy",
      "great",
      "good",
      "awesome",
      "love",
      "excellent",
      "amazing",
      "fantastic",
    ];

    const negativeWords = [
      "sad",
      "bad",
      "angry",
      "hate",
      "upset",
      "depressed",
      "terrible",
      "worst",
    ];

    const content = text.toLowerCase();

    let score = 0;

    positiveWords.forEach((word) => {
      if (content.includes(word)) score++;
    });

    negativeWords.forEach((word) => {
      if (content.includes(word)) score--;
    });

    if (score > 0) return "😊 Positive Mood Detected";
    if (score < 0) return "😢 Negative Mood Detected";

    return "😐 Neutral Mood";
  };

  const addEntry = (newEntry) => {
    setEntries((prev) => [newEntry, ...prev]);

    const result = analyzeSentiment(newEntry.text);
    setSentiment(result);
  };

  return (
    <main className="pt-24 pb-12 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="max-w-5xl mx-auto px-6">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-8">
          Your Journal
        </h1>

        <MoodSlider
          onMoodSelect={setSelectedMood}
          selectedMood={selectedMood}
        />

        <JournalForm
          onSave={addEntry}
          mood={selectedMood}
        />

        <SentimentCard sentiment={sentiment} />

        <JournalHistory entries={entries} />

        <MoodChart entries={entries} />
      </div>
    </main>
  );
}