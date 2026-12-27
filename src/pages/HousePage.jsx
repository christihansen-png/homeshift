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

  return (
    <section className="page">
      <h2>{house.address}</h2>
      {house.rooms.map((room) => (
          <div key={room.id} className="room-block">
          <h3>{room.name}</h3>
      <RoomCanvas
        room={room}
        onChange={(newRoom) => onRoomChange(house.id,  newRoom)} />
        </div>
        ))}
    </section>
  );
}

export default HousePage;