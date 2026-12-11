import { useState } from "react";

const SCALE = 3; // 1 inch = 3 pixels
const PAD = 60; // space around the room

// Turns inches into pixels on the screen
const px = (inches) => PAD + inches * SCALE;

function RoomCanvas({ width, length }) {
  const closet1 = { start: width - 42.4, width: 42.4, depth: 12 };
  const [items, setItems] = useState([
    { id: "window1", type: "window", wall: 2, start: 20, width: 35.4 },
    { id: "window2", type: "window", wall: 2, start: 90, width: 35.4 },
    { id: "door", type: "door", wall: 4, start: 2, width: 34 },
    { id: "closet2", type: "closet", wall: 4, start: 60, width: 51.4 },
  ]);
  const [dragId, setDragId] = useState(null);

  // Walk around the room clockwise (in inches), starting top-left
  const corners = [
    [0, 0],
    [closet1.start, 0],
    [closet1.start, -closet1.depth],
    [width, -closet1.depth],
    [width, length],
    [0, length],
  ];

  const points = corners.map(([x, y]) => `${px(x)},${px(y)}`).join(" ");

  const lineFor = (item) => {
    const x = item.wall === 2 ? width : 0;
    return {
      x1: px(x),
      y1: px(item.start),
      x2: px(x),
      y2: px(item.start + item.width),
    };
  };

  const wallRange = (wall) =>
    wall === 2 ? { min: -closet1.depth, max: length } : { min: 0, max: length };

  const colors = {
    window: "var(--blue)",
    door: "var(--sage)",
    closet: "var(--blush)",
  };

  const handleMove = (e) => {
    if (!dragId) return;
    const box = e.currentTarget.getBoundingClientRect();
    const mouse = (e.clientY - box.top - PAD) / SCALE;
    setItems(
      items.map((item) => {
        if (item.id !== dragId) return item;
        const { edgeBefore, edgeAfter } = edgesFor(item);
        const start = Math.max(
          edgeBefore,
          Math.min(edgeAfter - item.width, mouse - item.width / 2),
        );
        return { ...item, start };
      }),
    );
  };

  const edgesFor = (item) => {
    const range = wallRange(item.wall);
    const end = item.start + item.width;
    const others = items.filter(
      (n) => n.wall === item.wall && n.id !== item.id,
    );
    const before = others.filter((n) => n.start + n.width <= item.start);
    const after = others.filter((n) => n.start >= end);
    return {
      edgeBefore: Math.max(range.min, ...before.map((n) => n.start + n.width)),
      edgeAfter: Math.min(range.max, ...after.map((n) => n.start)),
    };
  };

  const dragged = items.find((item) => item.id === dragId);

  let gapBefore = null;
  let gapAfter = null;

  if (dragged) {
    const { edgeBefore, edgeAfter } = edgesFor(dragged);
    gapBefore = dragged.start - edgeBefore;
    gapAfter = edgeAfter - (dragged.start + dragged.width);
  }

  const labelX = dragged
    ? lineFor(dragged).x1 + (dragged.wall === 2 ? -45 : 8)
    : 0;

  return (
    <svg
      width={px(width) + PAD}
      height={px(length) + PAD}
      onPointerMove={handleMove}
      onPointerUp={() => setDragId(null)}
      onPointerLeave={() => setDragId(null)}
    >
      <polygon
        points={points}
        fill="white"
        stroke="var(--text)"
        strokeWidth={4}
      />

      {/* Wall 1 (top): closet 1 doors, at the back of the nook */}
      <line
        x1={px(closet1.start)}
        y1={px(-closet1.depth)}
        x2={px(width)}
        y2={px(-closet1.depth)}
        stroke="var(--blush)"
        strokeWidth={6}
      />

      {items.map((item) => (
        <line
          key={item.id}
          {...lineFor(item)}
          stroke={colors[item.type]}
          strokeWidth={6}
          onPointerDown={() => setDragId(item.id)}
          style={{ cursor: "grab" }}
        />
      ))}

      {dragged && (
        <g fontSize={12} fill="var(--text)">
          <text x={labelX} y={px(dragged.start) - 6}>
            ↑ {gapBefore.toFixed(1)}"
          </text>
          <text x={labelX} y={px(dragged.start + dragged.width) + 16}>
            ↓ {gapAfter.toFixed(1)}"
          </text>
        </g>
      )}

      <text x={px(0)} y={px(length) + 20} fontSize={12}>
        {width}" × {length}"
      </text>
    </svg>
  );
}

export default RoomCanvas;
