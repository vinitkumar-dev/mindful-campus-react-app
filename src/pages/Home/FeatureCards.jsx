// import { a } from "react-router-dom";

export default function FeatureCards() {
  const features = [
    {
      title: "Mood Tracking",
      description: "Log your feelings daily and visualize trends.",
      icon: "😊",
      a: "/journal",
    },
    {
      title: "AI Chatbot",
      description: "Get personalized advice and coping strategies.",
      icon: "🤖",
      a: "/chatbot",
    },
    {
      title: "Peer Support Circles",
      description: "Join anonymous group chats for shared support.",
      icon: "💬",
      a: "/peer-support",
    },
    {
      title: "Admin Insights",
      description: "View campus-wide stress and wellness trends.",
      icon: "📊",
      a: "/admin",
    },
  ];

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-gray-800 dark:text-gray-100 mb-12">
          Key Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <a
              to={feature.a}
              key={index}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-200">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                {feature.description}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
