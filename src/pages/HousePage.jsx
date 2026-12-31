import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import RoomCanvas from "../components/RoomCanvas.jsx";

function HousePage({
  houses,
  onRoomChange,
  onSaveToGarage,
  inventory,
  onDelete,
  onDeleteRoom,
}) {
  const { houseId } = useParams();
  const house = houses.find((savedHouse) => savedHouse.id === houseId);
  const navigate = useNavigate();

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
      <button
        type="button"
        className="delete-house"
        onClick={() => {
          if (window.confirm("Delete this house and ALL rooms?")) {
            onDelete(house.id);
            navigate("/");
          }
        }}
      >
        🗑 Delete house
      </button>
      {house.rooms.map((room) => (
        <div
          key={room.id}
          className={
            room.id === activeRoomId ? "room-block active" : "room-block"
          }
          onClick={() => setActiveRoomId(room.id)}
        >
          <h3>{room.name}</h3>
          {room.id === activeRoomId && (
            <div className="room-tools">
              <label>
                Room name{" "}
                <input
                  defaultValue={room.name}
                  onBlur={(event) =>
                    onRoomChange(house.id, {
                      ...room,
                      name: event.target.value.trim() || room.name,
                    })
                  }
                />
              </label>
              <button
                type="button"
                className="delete-house"
                onClick={() => {
                  if (window.confirm(`Delete ${room.name}?`)) {
                    onDeleteRoom(house.id, room.id);
                    setActiveRoomId(null);
                  }
                }}
              >
                🗑 Delete room
              </button>
            </div>
          )}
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
