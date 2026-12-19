import { useState, useEffect } from "react";
import { Routes, Route } from "react-router";

import NavBar from "./components/NavBar.jsx";
import RoomCanvas from "./components/RoomCanvas.jsx";
import ComingSoon from "./pages/ComingSoon.jsx";
import { myHouses } from "./data/myHouses.js";
import "./App.css";
import HowItWorks from "./components/HowItWorks.jsx";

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

  // Swap one changed room into its house, leave everything else alone
  const updateRoom = (houseId, newRoom) => {
    setHouses(
      houses.map((h) => {
        if (h.id !== houseId) return h;
        const rooms = h.rooms.map((r) => (r.id === newRoom.id ? newRoom : r));
        return { ...h, rooms };
      }),
    );
  };

  return (
    <div>
      <NavBar />
      <Routes>
        <Route path="/help" element={<section className="page"><HowItWorks /></section>} />
        <Route
          path="/"
          element={
            <RoomCanvas
              room={room}
              onChange={(newRoom) => updateRoom(house.id, newRoom)}
            />
          }
        />
        <Route path="/add-house" element={<ComingSoon title="Add house" />} />
        <Route path="/inventory" element={<ComingSoon title="Inventory" />} />
        <Route path="/search" element={<ComingSoon title="Search" />} />
        <Route path="/profile" element={<ComingSoon title="Profile" />} />
      </Routes>
    </div>
  );
}

export default App;
