import { Link } from "react-router";
import HowItWorks from "../components/HowItWorks";
import HouseCard from "../components/HouseCard.jsx";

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
       {houses.map((house) => (
          <HouseCard key={house.id} house={house} />
        ))}
        <Link to="/add-house" className="house-card add-card">
          + Add house
        </Link>
      </div>
    </section>
  );
}

export default HousesList;
