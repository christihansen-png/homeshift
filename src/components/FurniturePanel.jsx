import { useState } from "react";
import { bedSizes } from "../data/bedSizes.js";
import { catalog } from "../data/catalog.js";

function FurniturePanel({
  furniture,
  selectedId,
  onSelect,
  onPickBedSize,
  onUpdate,
  onAdd,
  onRemove,
  onSaveToGarage,
  inventory,
  onAddFromGarage,
}) {
  const selected = furniture.find((piece) => piece.id === selectedId);
  const [savedId, setSavedId] = useState(null);

  return (
    <aside className="panel">
      <h2>Furniture</h2>
      <select
        value=""
        onChange={(event) => {
          const fromGarage = inventory.find((piece) => piece.id === event.target.value);
          fromGarage ? onAddFromGarage(fromGarage) : onAdd(event.target.value);
        }}
      >
        <option value="">+ Add furniture</option>
        {Object.entries(catalog).map(([key, item]) => (
          <option key={key} value={key}>
            {item.label}
          </option>
        ))}
        {inventory.length > 0 && (
          <optgroup label="My Garage">
            {inventory.map((piece) => (
              <option key={piece.id} value={piece.id}>
                {piece.label}
              </option>
            ))}
          </optgroup>
        )}
      </select>
      <ul>
        {furniture.map((piece) => (
          <li
            key={piece.id}
            onClick={() => onSelect(piece.id)}
            className={piece.id === selectedId ? "selected" : ""}
          >
            {piece.label ?? catalog[piece.type].label}
          </li>
        ))}
      </ul>
      {selected && (
        <button onClick={() => onRemove(selected.id)}>
          Remove {selected.label ?? catalog[selected.type].label}
        </button>
      )}
      {selected && (
        <button
          onClick={() => onUpdate(selected.id, { locked: !selected.locked })}
        >
          {selected.locked ? "🔓 Unlock" : "🔒 Lock in place"}
        </button>
      )}
      {selected && (
        <button
          disabled={savedId === selected.id}
          onClick={() => {
            onSaveToGarage({
              ...selected,
              id: "inv-" + Date.now(),
              label: selected.label ?? catalog[selected.type].label,
              locked: false,
            });
            setSavedId(selected.id);
          }}
        >
          {savedId === selected.id ? "✓ Saved in garage" : "📦 Save to My Garage"}
        </button>
      )}
      {selected?.type === "bed" && (
        <label>
          Size:{" "}
          <select
            value={selected.size}
            onChange={(event) => onPickBedSize(event.target.value)}
          >
            {Object.entries(bedSizes).map(([key, size]) => (
              <option key={key} value={key}>
                {size.label}
              </option>
            ))}
          </select>
        </label>
      )}
      {selected?.type === "desk" && (
        <label>
          Shape:{" "}
          <select
            value={selected.shape}
            onChange={(event) => onUpdate(selected.id, { shape: event.target.value })}
          >
            <option value="L">L-shaped</option>
            <option value="rect">Straight</option>
          </select>
        </label>
      )}
      {selected &&
        selected.type !== "bed" &&
        ["width", "length", ...(selected.shape === "L" ? ["depth"] : [])].map(
          (field) => (
            <label key={selected.id + field}>
              {field}:{" "}
              <input
                type="number"
                defaultValue={selected[field]}
                onChange={(event) =>
                  event.target.value !== "" &&
                  onUpdate(selected.id, { [field]: Number(event.target.value) })
                }
              />
            </label>
          ),
        )}
    </aside>
  );
}

export default FurniturePanel;
