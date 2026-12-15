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
}) {
  const selected = furniture.find((f) => f.id === selectedId);

  return (
    <aside>
      <h2>Furniture</h2>
      <select value="" onChange={(e) => onAdd(e.target.value)}>
        <option value="">+ Add furniture</option>
        {Object.entries(catalog).map(([key, item]) => (
          <option key={key} value={key}>
            {item.label}
          </option>
        ))}
      </select>
      <ul>
        {furniture.map((f) => (
          <li
            key={f.id}
            onClick={() => onSelect(f.id)}
            style={{
              cursor: "pointer",
              fontWeight: f.id === selectedId ? "bold" : "normal",
            }}
          >
            {catalog[f.type].label}
          </li>
        ))}
      </ul>
      {selected && (
        <button onClick={() => onRemove(selected.id)}>
          Remove {catalog[selected.type].label}
        </button>
      )}
      {selected && (
        <button
          onClick={() => onUpdate(selected.id, { locked: !selected.locked })}
        >
          {selected.locked ? "🔓 Unlock" : "🔒 Lock in place"}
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
            <label key={field} style={{ display: "block" }}>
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
