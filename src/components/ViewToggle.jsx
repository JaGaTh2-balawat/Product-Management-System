export default function ViewToggle({ view, setView }) {
  return (
    <div className="flex gap-3">
      <button
        onClick={() => setView("table")}
        className={`px-5 py-3 rounded-xl font-semibold ${
          view === "table"
            ? "bg-indigo-600 text-white"
            : "bg-white text-gray-700"
        }`}
      >
        📋 Table
      </button>

      <button
        onClick={() => setView("card")}
        className={`px-5 py-3 rounded-xl font-semibold ${
          view === "card"
            ? "bg-indigo-600 text-white"
            : "bg-white text-gray-700"
        }`}
      >
        🧱 Cards
      </button>
    </div>
  );
}
