// src/components/WallEditor.jsx
//Lets the user type each wall's length and which way it turns

function WallEditor({ walls, onChange, gap }) {
  // Change one wall, keep the rest
  const updateWall = (i, changes) =>
    onChange(walls.map((w, j) =>
    (j === i ? { ...w, ...changes } : w)));

  const addWall = () => onChange([...walls, { length: 60, turn: "right" }]);
  const removeWall = (i) => onChange(walls.filter((_, j) => j !== i));

  return(
    <div className="wall-editor">
      <h4>Walls</h4>
      <p className="hint">Start at the top-left corner and go clockwise. </p>
      {gap > 0.5 && (
        <p className="warning">
          The walls are {gap.toFixed(1)}" apart. Check your lengths and turns.
        </p>
      )}
      <ol>
        {walls.map((wall, i) => (
          // Key includes the wall count so boxes refresh when a wall is removed
          <li key={`${i}-${walls.length}`}>
            <input type="number" min="1" defaultValue={wall.length} onChange={(e) => e.target.value !== "" && updateWall(i, { length: Number(e.target.value) })
          }
          />
          {" in, then turn "}
          <select value={wall.turn} onChange={(e) => updateWall(i, { turn: e.target.value })}> 
            <option value="right">right</option>
            <option value="left">left</option>
          </select>
          {walls.length > 4 && (
            <button type="button" onClick={() => removeWall(i)}> X </button>
          )}
          </li>
        ))}
      </ol>
      <button type="button" onClick={addWall}>
        + Add wall
      </button>
    </div>
  );
}

export default WallEditor;