import "./App.css";
import RoomCanvas from "./components/RoomCanvas.jsx";
import Logo from "./components/Logo.jsx";
import { useState, useEffect } from "react";
import { myHouses } from "./data/myHouses.js";

function App() {
  const [houses, setHouses] = useState(() => {
    const saved = localStorage.getItem("homeshift-houses");
    return saved ? JSON.parse(saved) : myHouses;
  });

  useEffect(() => {
    localStorage.setItem("homeshift-houses", JSON.stringify(houses));
  }, [houses]);

  const house = houses[0];
  const room = house.rooms[0];

  return (
    <div>
      <h1 className="logo">
        <Logo height={80} />
      </h1>
      <RoomCanvas
        room={room}
        onChange={(newRoom) =>
          setHouses(
            houses.map((h) =>
              h.id !== house.id
                ? h
                : {
                    ...h,
                    rooms: h.rooms.map((r) =>
                      r.id === newRoom.id ? newRoom : r,
                    ),
                  },
            ),
          )
        }
      />
    </div>
  );
}

export default App;
