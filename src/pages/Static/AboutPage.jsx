export default function AboutPage() {
  return (
    <main className="pt-24 pb-12 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-6">
          About MindfulCampus
        </h1>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
  MindfulCampus is a student-focused mental wellness platform that helps
  students manage stress, build self-awareness, and maintain emotional
  well-being. Through features like private journaling, mood tracking,
  anonymous peer support, and access to trusted mental health resources,
  we aim to create a safe and supportive environment where students can
  reflect, connect, and grow. Our mission is to make mental health support
  more accessible, reduce stigma, and empower students to thrive both
  academically and personally.
</p>
<div className="mt-8">
  <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-4">
    What We Offer
  </h2>

  <ul className="space-y-2 text-gray-700 dark:text-gray-300">
    <li>📝 Private Journaling for self-reflection</li>
    <li>📊 Mood Tracking with visual insights</li>
    <li>🤝 Anonymous Peer Support Community</li>
    <li>🧠 Mental Health Resources & Guidance</li>
    <li>🔔 Daily Wellness Reminders</li>
  </ul>
</div>
      </div>
    </main>
  );
}
