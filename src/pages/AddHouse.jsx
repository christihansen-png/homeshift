import { useState } from "react";
import { useNavigate } from "react-router";
import { roomTypes } from "../data/roomTypes.js";

//The rooms that get a checkbox (bedrooms and bathrooms come from the numbers)
const extraTypes = [
  "kitchen",
  "living",
  "dining",
  "office",
  "laundry",
  "garage",
];

function AddHouse({ onAdd }) {
  const [form, setForm] = useState({
    address: "",
    name: "",
    beds: 1,
    baths: 1,
    extras: ["kitchen", "living"],
  });
  const navigate = useNavigate();

  // One handler for every box: the box's name says which field to update
  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  };

  // Checked? take it out. Not checked? add it.
  const toggleExtra = (type) => {
    const extras = form.extras.includes(type)
      ? form.extras.filter((extra) => extra !== type)
      : [...form.extras, type];
    setForm({ ...form, extras });
  };

  // Build one room with the standard size for its type
  const makeRoom = (type, name, index) => ({
    id: `room-${Date.now()}-${type}-${index}`,
    type,
    name,
    width: roomTypes[type].width,
    length: roomTypes[type].length,
    items: [],
    furniture: [],
  });

  const handleSubmit = (event) => {
    event.preventDefault(); //stop the browser from reloading the page
    if (!form.address.trim()) return;

    const bedrooms = Array.from({ length: Number(form.beds) }, (_, index) =>
      makeRoom("bedroom", `Bedroom ${index + 1}`, index),
    );
    const bathrooms = Array.from({ length: Math.ceil(form.baths) }, (_, index) =>
      makeRoom("bathroom", `Bathroom ${index + 1}`, index),
    );
    const extras = form.extras.map((type, index) =>
      makeRoom(type, roomTypes[type].label, index),
    );
    const rooms = [...extras, ...bedrooms, ...bathrooms];

    const id = "house-" + Date.now();
    onAdd({
      id,
      address: form.address.trim(),
      name: form.name.trim(),
      beds: Number(form.beds),
      baths: Number(form.baths),
      rooms,
    });
    navigate(`/house/${id}`);
  };

  return (
    <section className="page">
      <h2>Add a House</h2>
      <form className="house-form" onSubmit={handleSubmit}>
        <label>
          Address
          <input
            name="address"
            value={form.address}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Name (optional)
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. The Simpsons"
          />
        </label>

        <div className="form-row">
          <label>
            Beds
            <input
              type="number"
              name="beds"
              min="0"
              value={form.beds}
              onChange={handleChange}
            />
          </label>

          <label>
            Baths
            <input
              type="number"
              name="baths"
              min="0"
              step="0.5"
              value={form.baths}
              onChange={handleChange}
            />
          </label>
        </div>

        <fieldset className="room-picker">
          <legend>Other rooms</legend>
          {extraTypes.map((type) => (
            <label key={type}>
              <input
                type="checkbox"
                checked={form.extras.includes(type)}
                onChange={() => toggleExtra(type)}
              />
              {roomTypes[type].label}
            </label>
          ))}
        </fieldset>

        <button type="submit">Add house</button>
      </form>
    </section>
  );
}

export default AddHouse;
