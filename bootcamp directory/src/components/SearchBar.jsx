function SearchBar({ search, setSearch }) {
  return (
    <div className="search-bar">
      <span className="search-icon" aria-hidden="true"></span>

      <input
        type="text"
        aria-label="Search by name or course"
        placeholder="Search by name or course..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;