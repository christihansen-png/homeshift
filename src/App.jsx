import "./App.css";
import RoomCanvas from "./components/RoomCanvas.jsx";
import { useState, useEffect } from "react";
import { myHouses } from "./data/myHouses.js";
import { Routes, Route } from "react-router";
import NavBar from "./components/NavBar.jsx";
import ComingSoon from "./pages/ComingSoon.jsx";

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
      <NavBar />
      <Routes>
        <Route
          path="/"
          element={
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
          }
        />
        <Route path="/add-house" element={<ComingSoon title="Add house" />} />
        <Route
          path="/inventory"
          element={<ComingSoon title="Furniture inventory" />}
        />
        <Route path="/search" element={<ComingSoon title="Search" />} />
        <Route path="/profile" element={<ComingSoon title="Profile" />} />
      </Routes>
    </div>
  );
}

export default App;
