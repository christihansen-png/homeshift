import { useState, useEffect } from "react";
import { Routes, Route } from "react-router";
import NavBar from "./components/NavBar.jsx";
import Footer from "./components/Footer.jsx"
import HowItWorks from "./components/HowItWorks.jsx";
import HousePage from "./pages/HousePage.jsx";
import HousesList from "./pages/HousesList.jsx";
import ComingSoon from "./pages/ComingSoon.jsx";
import { myHouses } from "./data/myHouses.js";
import "./App.css";
import AddHouse from "./pages/AddHouse.jsx";
import Garage from "./pages/Garage.jsx";
import Search from "./pages/Search.jsx";

function App() {
  const [houses, setHouses] = useState(() => {
    const saved = localStorage.getItem("homeshift-houses");
    return saved ? JSON.parse(saved) : myHouses;
  });

  useEffect(() => {
    localStorage.setItem("homeshift-houses", JSON.stringify(houses));
  }, [houses]);

  const [inventory, setInventory] = useState(() => {
    const saved = localStorage.getItem("homeshift-inventory");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("homeshift-inventory", JSON.stringify(inventory));
  }, [inventory]);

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

  // Take one room out of its house
  const removeRoom = (houseId, roomId) => {
    setHouses(
      houses.map((h) =>
      h.id === houseId? { ...h, rooms: h.rooms.filter((r) => 
      r.id !== roomId) }
      : h,
    ),
    );
  };

  // Add a new house to the end of the list
  const addHouse = (newHouse) => {
    setHouses([...houses, newHouse]);
  };

  // Remove an old house from your account
  const removeHouse = (id) =>
    setHouses(houses.filter((h) =>
    h.id !== id));

  // Inventory: the stager's own furniture pieces
  const addInventory = (piece) => setInventory([...inventory, piece]);
  const removeFromInventory = (id) =>
    setInventory(inventory.filter((p) => p.id !== id));

  return (
    <div className="app">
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
          element={
            <HousePage
              houses={houses}
              inventory={inventory}
              onRoomChange={updateRoom}
              onSaveToGarage={addInventory}
              onDelete={removeHouse}
              onDeleteRoom={removeRoom}
            />
          }
        />

        <Route path="/" element={<HousesList houses={houses} />} />
        <Route path="/add-house" element={<AddHouse onAdd={addHouse} />} />
        <Route
          path="/garage"
          element={
            <Garage
              inventory={inventory}
              onAdd={addInventory}
              onRemove={removeFromInventory}
            />
          }
        />
        <Route path="/search" element={<Search houses={houses} />} />
        <Route path="/profile" element={<ComingSoon title="Profile" />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
