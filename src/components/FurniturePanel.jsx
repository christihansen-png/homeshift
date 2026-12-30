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
  const selected = furniture.find((f) => f.id === selectedId);
  const [savedId, setSavedId] = useState(null);

  return (
    <aside className="panel">
      <h2>Furniture</h2>
      <select
        value=""
        onChange={(e) => {
          const fromGarage = inventory.find((p) => p.id === e.target.value);
          fromGarage ? onAddFromGarage(fromGarage) : onAdd(e.target.value);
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
            {inventory.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </optgroup>
        )}
      </select>
      <ul>
        {furniture.map((f) => (
          <li
            key={f.id}
            onClick={() => onSelect(f.id)}
            className={f.id === selectedId ? "selected" : ""}
          >
            {f.label ?? catalog[f.type].label}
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
            onChange={(e) => onPickBedSize(e.target.value)}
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
            onChange={(e) => onUpdate(selected.id, { shape: e.target.value })}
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
                onChange={(e) =>
                  e.target.value !== "" &&
                  onUpdate(selected.id, { [field]: Number(e.target.value) })
                }
              />
            </label>
          ),
        )}
    </aside>
  );
}

export default FurniturePanel;
