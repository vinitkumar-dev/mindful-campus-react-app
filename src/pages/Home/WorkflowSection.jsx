export default function WorkflowSection() {
  const steps = [
    {
      title: "Track Your Mood",
      description: "Log your daily feelings with a simple slider.",
      icon: "📱",
    },
    {
      title: "Chat with AI",
      description: "Get instant support and coping strategies.",
      icon: "🤖",
    },
    {
      title: "Join Peer Support",
      description: "Talk anonymously with fellow students.",
      icon: "👥",
    },
    {
      title: "View Insights",
      description: "See campus-wide stress and wellness trends.",
      icon: "📊",
    },
  ];

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-12">
          How It Works
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition"
            >
              <div className="text-4xl mb-4">{step.icon}</div>
              <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-200">
                {step.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
