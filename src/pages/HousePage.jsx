import { useState } from "react";
import { useParams } from "react-router";
import RoomCanvas from "../components/RoomCanvas.jsx";

function HousePage({ houses, onRoomChange, onSaveToGarage, inventory }) {
  const { houseId } = useParams();
  const house = houses.find((h) => h.id === houseId);

  const [activeRoomId, setActiveRoomId] = useState(null);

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
        <div
          key={room.id}
          className={
            room.id === activeRoomId ? "room-block active" : "room-block"
          }
          onClick={() => setActiveRoomId(room.id)}
        >
          <h3>{room.name}</h3>
          <RoomCanvas
            room={room}
            onChange={(newRoom) => onRoomChange(house.id, newRoom)}
            active={room.id === activeRoomId}
            inventory={inventory}
            onSaveToGarage={onSaveToGarage}
          />
        </div>
      ))}
    </section>
  );
}

export default HousePage;
