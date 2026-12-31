import { useState } from "react";
import HouseCard from "../components/HouseCard.jsx";

function Search({ houses }) {
  const [query, setQuery] = useState("");

  // Lowercase both sides so "Sutter" finds "sutter creek"
  const searchText = query.trim().toLowerCase();
  const results = houses.filter(
    (house) =>
      house.address.toLowerCase().includes(searchText) ||
      (house.name ?? "").toLowerCase().includes(searchText),
  );

  return (
    <section className="page">
      <h2>Search houses</h2>
      <input
        className="search-box"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search by address or name"
        autoFocus
      />

      {searchText && results.length === 0 && (
        <p className="hint">No houses match. Add new house?</p>
      )}

      <div className="house-grid">
        {results.map((house) => (
          <HouseCard key={house.id} house={house} />
        ))}
      </div>
    </section>
  );
}

export default Search;
