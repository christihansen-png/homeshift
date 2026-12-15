import { useState, useEffect } from "react";
import { myFurniture } from "../data/myFurniture.js";
import { bedSizes } from "../data/bedSizes.js";
import FurniturePanel from "../components/FurniturePanel.jsx";
import { catalog } from "../data/catalog";

const SCALE = 3; // 1 inch = 3 pixels
const PAD = 60; // space around the room

// Turns inches into pixels on the screen
const px = (inches) => PAD + inches * SCALE;
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

const overlaps = (a, b) =>
  a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;

function RoomCanvas({ width, length }) {
  const closet1 = { start: width - 42.4, width: 42.4, depth: 12 };
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem("homeshift-items");
    return saved
      ? JSON.parse(saved)
      : [
          { id: "window1", type: "window", wall: 2, start: 20, width: 35.4 },
          { id: "window2", type: "window", wall: 2, start: 90, width: 35.4 },
          { id: "door", type: "door", wall: 4, start: 2, width: 34 },
          { id: "closet2", type: "closet", wall: 4, start: 60, width: 51.4 },
        ];
  });
  const [furniture, setFurniture] = useState(() => {
    const saved = localStorage.getItem("homeshift-furniture");
    return saved ? JSON.parse(saved) : myFurniture;
  });
  const [dragId, setDragId] = useState(null);
  const [grab, setGrab] = useState({ x: 0, y: 0 });
  const [selectedId, setSelectedId] = useState(null);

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

  const turnedShape = (f) => {
    let pts =
      f.shape === "L"
        ? [
            [0, 0],
            [f.width, 0],
            [f.width, f.depth],
            [f.depth, f.depth],
            [f.depth, f.length],
            [0, f.length],
          ]
        : f.shape === "circle"
          ? Array.from({ length: 32 }, (_, i) => {
              const a = (i / 32) * 2 * Math.PI;
              return [
                f.width / 2 + (f.width / 2) * Math.cos(a),
                f.length / 2 + (f.length / 2) * Math.sin(a),
              ];
            })
          : [
              [0, 0],
              [f.width, 0],
              [f.width, f.length],
              [0, f.length],
            ];
    let w = f.width;
    let h = f.length;
    for (let i = 0; i < f.turns; i++) {
      pts = pts.map(([x, y]) => [h - y, x]);
      [w, h] = [h, w];
    }
    return { pts, w, h };
  };

  const boxesOf = (f, local) => {
    let boxes =
      local ??
      (f.shape === "L"
        ? [
            { x: 0, y: 0, w: f.width, h: f.depth },
            { x: 0, y: 0, w: f.depth, h: f.length },
          ]
        : [{ x: 0, y: 0, w: f.width, h: f.length }]);
    let W = f.width;
    let H = f.length;
    for (let i = 0; i < f.turns; i++) {
      boxes = boxes.map((b) => ({
        x: H - (b.y + b.h),
        y: b.x,
        w: b.h,
        h: b.w,
      }));
      [W, H] = [H, W];
    }
    return boxes.map((b) => ({ ...b, x: b.x + f.x, y: b.y + f.y }));
  };

  const pillowCount = { twin: 1, full: 2, queen: 2, king: 3, calKing: 3 };
  const pillowsFor = (f) => {
    const n = pillowCount[f.size] || 0;
    const pw = (f.width - 3 * (n + 1)) / n;
    return Array.from({ length: n }, (_, i) => ({
      x: 3 + i * (pw + 3),
      y: 3,
      w: pw,
      h: 12,
    }));
  };

  const deskPoints = (f) =>
    turnedShape(f)
      .pts.map(([x, y]) => `${px(f.x + x)},${px(f.y + y)}`)
      .join(" ");

  const toInches = (e, svg) => {
    const box = svg.getBoundingClientRect();
    const k = (px(width) + PAD) / box.width; // undo phone shrinking
    return {
      x: ((e.clientX - box.left) * k - PAD) / SCALE,
      y: ((e.clientY - box.top) * k - PAD) / SCALE,
    };
  };

  const colors = {
    window: "var(--blue)",
    door: "var(--sage)",
    closet: "var(--blush)",
  };

  const handleMove = (e) => {
    if (!dragId) return;
    const m = toInches(e, e.currentTarget);
    const mouse = m.y;
    const mouseX = m.x;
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
    setFurniture(
      furniture.map((f) => {
        if (f.id !== dragId) return f;
        const { w, h } = turnedShape(f);
        const next = {
          x: clamp(mouseX - grab.x, 0, width - w),
          y: clamp(mouse - grab.y, 0, length - h),
          w,
          h,
        };
        const moved = { ...f, x: next.x, y: next.y };
        const hits = furniture.some((o) => {
          if (o.id === f.id || catalog[o.type].floor || catalog[f.type].floor)
            return false;
          return boxesOf(moved).some((a) =>
            boxesOf(o).some((b) => overlaps(a, b)),
          );
        });
        if (hits) return f;
        return { ...f, x: next.x, y: next.y };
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

  const desk = furniture.find((f) => f.id === dragId);
  const deskSize = desk ? turnedShape(desk) : null;

  const pickBedSize = (sizeKey) => {
    const size = bedSizes[sizeKey];
    setFurniture(
      furniture.map((f) => {
        if (f.id !== "bed") return f;
        const updated = {
          ...f,
          size: sizeKey,
          width: size.width,
          length: size.length,
        };
        const { w, h } = turnedShape(updated);
        return {
          ...updated,
          x: clamp(updated.x, 0, width - w),
          y: clamp(updated.y, 0, length - h),
        };
      }),
    );
  };

  const updatePiece = (id, changes) => {
    setFurniture(
      furniture.map((f) => {
        if (f.id !== id) return f;
        const updated = { ...f, ...changes };
        const { w, h } = turnedShape(updated);
        return {
          ...updated,
          x: clamp(updated.x, 0, width - w),
          y: clamp(updated.y, 0, length - h),
        };
      }),
    );
  };

  const addPiece = (type) => {
    const id = `${type}-${Date.now()}`;
    setFurniture([
      ...furniture,
      { ...catalog[type], id, type, x: 10, y: 10, turns: 0 },
    ]);
    setSelectedId(id);
  };

  const removePiece = (id) => {
    setFurniture(furniture.filter((f) => f.id !== id));
    setSelectedId(null);
  };

  useEffect(() => {
    localStorage.setItem("homeshift-furniture", JSON.stringify(furniture));
  }, [furniture]);

  useEffect(() => {
    localStorage.setItem("homeshift-items", JSON.stringify(items));
  }, [items]);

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
    <>
      <div className="layout">
        <svg
          className="room"
          width={px(width) + PAD}
          height={px(length) + PAD}
          viewBox={`0 0 ${px(width) + PAD} ${px(length) + PAD}`}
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
              style={{ cursor: dragId === item.id ? "grabbing" : "grab" }}
            />
          ))}

          {[...furniture]
            .sort(
              (a, b) =>
                (catalog[b.type].floor ? 1 : 0) -
                (catalog[a.type].floor ? 1 : 0),
            )
            .map((f) => (
              <polygon
                key={f.id}
                points={deskPoints(f)}
                fill={catalog[f.type].color}
                stroke={f.id === selectedId ? "var(--sage)" : "var(--text)"}
                strokeWidth={f.id === selectedId ? 4 : 2}
                style={{
                  cursor: f.locked
                    ? "default"
                    : dragId === f.id
                      ? "grabbing"
                      : "grab",
                }}
                onPointerDown={(e) => {
                  const m = toInches(e, e.currentTarget.ownerSVGElement);
                  setGrab({ x: m.x - f.x, y: m.y - f.y });
                  if (!f.locked) setDragId(f.id);
                  setSelectedId(f.id);
                }}
                onDoubleClick={() =>
                  !f.locked &&
                  setFurniture(
                    furniture.map((p) =>
                      p.id === f.id ? { ...p, turns: (p.turns + 1) % 4 } : p,
                    ),
                  )
                }
              />
            ))}
          {furniture
            .filter((f) => f.type === "bed")
            .flatMap((f) =>
              boxesOf(f, pillowsFor(f)).map((p, i) => (
                <rect
                  key={f.id + i}
                  x={px(p.x)}
                  y={px(p.y)}
                  width={p.w * SCALE}
                  height={p.h * SCALE}
                  rx={6}
                  fill="white"
                  stroke="var(--text)"
                  style={{ pointerEvents: "none" }}
                />
              )),
            )}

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
          {desk && (
            <g fontSize={12} fill="var(--text)" textAnchor="middle">
              <text x={px(desk.x / 2)} y={px(desk.y + deskSize.h / 2)}>
                ← {desk.x.toFixed(1)}"
              </text>
              <text
                x={px((desk.x + deskSize.w + width) / 2)}
                y={px(desk.y + deskSize.h / 2)}
              >
                {(width - desk.x - deskSize.w).toFixed(1)}" →
              </text>
              <text x={px(desk.x + deskSize.w / 2)} y={px(desk.y / 2)}>
                ↑ {desk.y.toFixed(1)}"
              </text>
              <text
                x={px(desk.x + deskSize.w / 2)}
                y={px((desk.y + deskSize.h + length) / 2)}
              >
                ↓ {(length - desk.y - deskSize.h).toFixed(1)}"
              </text>
            </g>
          )}

          <text x={px(0)} y={px(length) + 20} fontSize={12}>
            {width}" × {length}"
          </text>
        </svg>
        <FurniturePanel
          furniture={furniture}
          selectedId={selectedId}
          onSelect={setSelectedId}
          onPickBedSize={pickBedSize}
          onUpdate={updatePiece}
          onAdd={addPiece}
          onRemove={removePiece}
        />
      </div>
    </>
  );
}

export default RoomCanvas;
