import { useState, useEffect } from "react";
import { Routes, Route } from "react-router";
import NavBar from "./components/NavBar.jsx";
import HowItWorks from "./components/HowItWorks.jsx";
import HousePage from "./pages/HousePage.jsx";
import HousesList from "./pages/HousesList.jsx";
import ComingSoon from "./pages/ComingSoon.jsx";
import { myHouses } from "./data/myHouses.js";
import "./App.css";
import AddHouse from "./pages/AddHouse.jsx"

function App() {
  const [houses, setHouses] = useState(() => {
    const saved = localStorage.getItem("homeshift-houses");
    return saved ? JSON.parse(saved) : myHouses;
  });

  useEffect(() => {
    localStorage.setItem("homeshift-houses", JSON.stringify(houses));
  }, [houses]);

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

  // Add a new house to the end of the list
  const addHouse = (newHouse) => {
    setHouses([...houses, newHouse]);
  };

  return (
    <div>
      <NavBar />
      <Routes>
        <Route
          path="/help"
          element={
            <section className="page">
              <HowItWorks />
            </section>
          }
        />
        <Route
          path="/house/:houseId"
          element={<HousePage houses={houses} onRoomChange={updateRoom} />}> </Route>
        
        <Route path="/" element={<HousesList houses={houses} />} />
        <Route path="/add-house" element={<AddHouse onAdd={addHouse} />} />
        <Route path="/inventory" element={<ComingSoon title="Inventory" />} />
        <Route path="/search" element={<ComingSoon title="Search" />} />
        <Route path="/profile" element={<ComingSoon title="Profile" />} />
      </Routes>
    </div>
  );
}

export default App;
