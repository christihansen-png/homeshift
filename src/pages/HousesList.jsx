import { Link } from "react-router";
import HowItWorks from "../components/HowItWorks";

function HousesList({ houses }) {
  if (houses.length === 0) {
    return (
      <section className="page empty-state">
        <h2>Welcome to HomeShift</h2>
        <HowItWorks />
      </section>
    );
  }
  return (
    <section className="page">
      <h2>All houses</h2>
      <div className="house-grid">
        {houses.map((h) => (
          <Link key={h.id} to={`/house/${h.id}`} className="house-card">
            <h3>{h.address}</h3>
            {h.name && <p>{h.name}</p>}
            <p>
              {h.beds} bed · {h.baths} bath
            </p>
            <p>
              {h.rooms.length} {h.rooms.length === 1 ? "room" : "rooms"}
            </p>
          </Link>
        ))}
        <Link to="/add-house" className="house-card add-card">
          + Add house
        </Link>
      </div>
    </section>
  );
}

export default HousesList;
