import { useState } from "react";
import { useNavigate } from "react-router";

function AddHouse({ onAdd }) {
  const [form, setForm] = useState({
    address: "",
    name: "",
    beds: 1,
    baths: 1,
  });
  const navigate = useNavigate();

  // One handler for every box: the box's name says which field to update
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault(); //stop the browser from reloading the page
    if (!form.address.trim()) return;

    const id = "house-" + Date.now();
    onAdd({
      id,
      address: form.address.trim(),
      name: form.name.trim(),
      beds: Number(form.beds),
      baths: Number(form.baths),
      rooms: [
        {
          id: "room-" + Date.now(),
          name: "Room 1",
          width: 120,
          length: 120,
          items: [],
          furniture: [],
        },
      ],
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

        <button type="submit">Add house</button>
      </form>
    </section>
  );
}

export default AddHouse;
