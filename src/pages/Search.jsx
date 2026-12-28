import { useState } from "react";
import HouseCard from "../components/HouseCard.jsx";

function Search({ houses }) {
  const [query, setQuery] = useState("");

  // Lowercase both sides so "Sutter" finds "sutter creek"
  const q = query.trim().toLowerCase();
  const results = houses.filter(
    (h) =>
      h.address.toLowerCase().includes(q) ||
      (h.name ?? "").toLowerCase().includes(q),
  );

  return (
    <section className="page">
      <h2>Search houses</h2>
      <input
        className="search-box"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by address or name"
        autoFocus
      />

      {q && results.length === 0 && (
        <p className="hint">No houses match. Add new house?</p>
      )}

      <div className="house-grid">
        {results.map((h) => (
          <HouseCard key={h.id} house={h} />
        ))}
      </div>
    </section>
  );
}

export default Search;
