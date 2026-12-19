import { useParams } from "react-router";
import RoomCanvas from "../components/RoomCanvas.jsx";

function HousePage({ houses, onRoomChange }) {
  const { houseId } = useParams();
  const house = houses.find((h) => h.id === houseId);

  if (!house) {
    return (
      <section className="page">
        <h2>House not found</h2>
      </section>
    );
  }

  const room = house.rooms[0];

  return (
    <section className="page">
      <h2>{house.address}</h2>
      <RoomCanvas
        room={room}
        onChange={(newRoom) => onRoomChange(house.id, newRoom)}
      />
    </section>
  );
}

export default HousePage;