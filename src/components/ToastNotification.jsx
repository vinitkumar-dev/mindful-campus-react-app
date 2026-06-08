export default function ToastNotification({ message, type = "info" }) {
  const colors = {
    info: "bg-blue-100 text-blue-700",
    success: "bg-green-100 text-green-700",
    error: "bg-red-100 text-red-700",
  };

  return (
    <div className={`fixed bottom-4 right-4 px-4 py-2 rounded shadow-md ${colors[type]}`}>
      {message}
    </div>
  );
}
