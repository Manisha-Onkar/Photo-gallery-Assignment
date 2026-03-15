export default function SearchBar({ search, setSearch }) {

  return (
    <input
      type="text"
      placeholder="Search by author"
      value={search}
       // update search state when user types
      onChange={(e) => setSearch(e.target.value)}
      className="border p-2 w-full mb-4"
    />
  );
}