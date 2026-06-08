export default function EscalationBanner() {
  return (
    <div className="mb-6 p-4 bg-red-100 dark:bg-red-800 text-red-700 dark:text-red-200 rounded-lg shadow-md">
      <p className="font-semibold">
        Need urgent help? Reach out to a counselor immediately.
      </p>
      <p className="text-sm">
        Call <a href="tel:1800599" className="underline">1800-599</a> or visit your campus support center.
      </p>
    </div>
  );
}
