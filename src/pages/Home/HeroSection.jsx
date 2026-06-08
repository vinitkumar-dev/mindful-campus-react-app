import { a } from "react-router-dom";

export default function HeroSection() {
  return (
    <section className="bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500 text-white py-20">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
        
        {/* Left Content */}
        <div className="md:w-1/2 space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Your AI Mental Health Companion for College Students
          </h1>
          <p className="text-lg md:text-xl text-indigo-100">
            Track your mood, get support, and manage stress with MindfulCampus.
          </p>
          <div className="flex space-x-4">
            <a
              to="/journal"
              className="px-6 py-3 bg-white text-indigo-600 font-semibold rounded-md shadow hover:bg-indigo-100"
            >
              Start Journaling
            </a>
            <a
              to="/peer-support"
              className="px-6 py-3 bg-purple-600 font-semibold rounded-md shadow hover:bg-purple-700"
            >
              Join Peer Support
            </a>
          </div>
        </div>

        {/* Right Illustration */}
        <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center">
          <img
            src="/assets/student-laptop.svg"
            alt="Relaxed student with laptop"
            className="w-80 md:w-96 drop-shadow-lg"
          />
        </div>
      </div>
    </section>
  );
}
