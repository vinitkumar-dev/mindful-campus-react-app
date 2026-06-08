export default function ChatRoomList({ rooms = [], onJoin }) {
  return (
    <div className="mb-6">
      <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-4">
        Available Chat Rooms
      </h2>
      <ul className="space-y-3">
        {rooms.map((room, index) => (
          <li
            key={index}
            className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md flex justify-between items-center"
          >
            <span className="text-gray-700 dark:text-gray-200">{room.name}</span>
            <button
              onClick={() => onJoin(room)}
              className="px-3 py-1 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
            >
              Join
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
