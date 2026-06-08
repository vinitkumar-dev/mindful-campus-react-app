export default function DashboardLayout({ children }) {
  return (
    <main className="pt-24 pb-12 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="max-w-6xl mx-auto px-6">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-8">
          Admin Dashboard
        </h1>
        {children}
      </div>
    </main>
  );
}
