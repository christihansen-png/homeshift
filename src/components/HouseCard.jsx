// One house card, shared by the All houses page and Search page.
import { Link }from "react-router";

function HouseCard({ house }) {
  return (
    <Link to={`/house/${house.id}`} className="house-card">
      <h3>{house.address}</h3>
      {house.name && <p>{house.name}</p>}
      <p>{house.beds} bed • {house.baths} bath
         </p>
         <p>
          {house.rooms.length} {house.rooms.length === 1 ? "room" : "rooms"}
         </p>
    </Link>
  );
}

export default HouseCard;