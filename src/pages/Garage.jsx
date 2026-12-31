// "My Garage": the stager's own furniture, saved separately from house

import { useState } from "react";
import { catalog } from "../data/catalog";
import EmptyGarage from "../components/EmptyGarage.jsx";

function Garage({ inventory, onAdd, onRemove }) {
  const [form, setForm] = useState({
    type: "couch",
    label: "",
    width: catalog.couch.width,
    length: catalog.couch.length,
  });

  //Picking a type fills in that type's standard size
  const pickType = (type) =>
    setForm({
      ...form,
      type,
      width: catalog[type].width,
      length: catalog[type].length,
    });

  const handleSubmit = (event) => {
    event.preventDefault();
    onAdd({
      ...catalog[form.type],
      // shape, color, depth, etc.
      id: "inv-" + Date.now(),
      type: form.type,
      label: form.label.trim() || catalog[form.type].label,
      width: Number(form.width),
      length: Number(form.length),
    });
    setForm({ ...form, label: "" });
  };

  return (
    <section className="page">
      <h2>My Garage</h2>
      <p className="hint">Your own furniture, ready to drop into any room.</p>

      <form className="house-form" onSubmit={handleSubmit}>
        <label>
          Type{" "}
          <select value={form.type} onChange={(event) => pickType(event.target.value)}>
            {Object.entries(catalog).map(([key, item]) => (
              <option key={key} value={key}>
                {item.label}
              </option>
            ))}
          </select>
        </label>

        <label>
          Name (optional)
          <input
            value={form.label}
            onChange={(event) => setForm({ ...form, label: event.target.value })}
            placeholder="e.g. Gray sofa"
          />
        </label>

        <div className="form-row">
          <label>
            Width (in)
            <input
              type="number"
              min="1"
              value={form.width}
              onChange={(event) => setForm({ ...form, width: event.target.value })}
            />
          </label>
          <label>
            Length (in)
            <input
              type="number"
              min="1"
              value={form.length}
              onChange={(event) => setForm({ ...form, length: event.target.value })}
            />
          </label>
        </div>

        <button type="submit">Add to garage</button>
      </form>

      {inventory.length === 0 ? (
        <div className="empty-garage">
          <EmptyGarage />
          <h3>Your garage is empty!</h3>
          <p>
            Even the dust bunny is lonely. Add a piece above, or tap 📦 Save to
            My Garage in any room.
          </p>
        </div>
      ) : (
        <ul className="garage-list">
          {inventory.map((piece) => (
            <li key={piece.id}>
              <span>
                <strong>{piece.label}</strong> •{catalog[piece.type].label} • {piece.width}"
                X {piece.length}"
              </span>
              <button type="button" onClick={() => onRemove(piece.id)}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default Garage;
