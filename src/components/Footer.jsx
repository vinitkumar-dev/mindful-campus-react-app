export default function Footer() {
  return (
    <footer className="bg-gray-100 dark:bg-gray-800 py-6 ">
      <div className="max-w-6xl mx-auto px-6 text-center text-gray-600 dark:text-gray-300">
        <p>&copy; {new Date().getFullYear()} MindfulCampus. All rights reserved.</p>
        <p className="mt-2">
          <a href="/privacy" className="hover:text-indigo-600">Privacy Policy</a>
        </p>
      </div>
    </footer>
  );
}
