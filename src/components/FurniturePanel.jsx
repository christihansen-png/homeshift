import { bedSizes } from "../data/bedSizes.js";

function FurniturePanel({ furniture, selectedId, onSelect, onPickBedSize }) {
  const selected = furniture.find((f) => f.id === selectedId);

  return (
    <aside>
      <h2>Furniture</h2>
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
            {f.type}
          </li>
        ))}
      </ul>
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
    </aside>
  );
}

export default FurniturePanel;
