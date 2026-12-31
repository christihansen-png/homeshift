//Lets the user type each wall's length and which way it turns

function WallEditor({ walls, onChange, gap }) {
  // Change one wall, keep the rest
  const updateWall = (index, changes) =>
    onChange(
      walls.map((wall, wallIndex) =>
        wallIndex === index ? { ...wall, ...changes } : wall,
      ),
    );

  const addWall = () => onChange([...walls, { length: 60, turn: "right" }]);
  const removeWall = (index) =>
    onChange(walls.filter((_, wallIndex) => wallIndex !== index));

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
        {walls.map((wall, index) => (
          // Key includes the wall count so boxes refresh when a wall is removed
          <li key={`${index}-${walls.length}`}>
            <input type="number" min="1" defaultValue={wall.length} onChange={(event) =>
              event.target.value !== "" &&
              updateWall(index, { length: Number(event.target.value) })
          }
          />
          {" in, then turn "}
          <select value={wall.turn} onChange={(event) => updateWall(index, { turn: event.target.value })}> 
            <option value="right">right</option>
            <option value="left">left</option>
          </select>
          {walls.length > 4 && (
            <button type="button" onClick={() => removeWall(index)}> X </button>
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