export default function SearchBar({ search, setSearch }) {
  return (
    <input
      className="w-full md:w-1/2 px-5 py-3 rounded-xl shadow-md focus:outline-none focus:ring-4 focus:ring-indigo-300"
      placeholder="🔍 Search products..."
      value={search}
      onChange={e => setSearch(e.target.value)}
    />
  );
}
