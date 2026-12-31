import { useState } from "react";
import { bedSizes } from "../data/bedSizes.js";
import FurniturePanel from "../components/FurniturePanel.jsx";
import { catalog } from "../data/catalog";
import { cornersFromWalls, rectWalls } from "../utils/walls.js";
import WallEditor from "./WallEditor.jsx";

const SCALE = 3; // 1 inch = 3 pixels
const PAD = 60; // space around the room

// Turns inches into pixels on the screen
const px = (inches) => PAD + inches * SCALE;
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

const overlaps = (boxA, boxB) =>
  boxA.x < boxB.x + boxB.width &&
  boxA.x + boxA.width > boxB.x &&
  boxA.y < boxB.y + boxB.height &&
  boxA.y + boxA.height > boxB.y;

function RoomCanvas({ room, onChange, active, onSaveToGarage, inventory }) {
  const { items, furniture } = room;
  // Old rooms only have width/length, so give them 4 plain walls
  const walls = room.walls ?? rectWalls(room.width, room.length);
  const { corners, width, length, gap } = cornersFromWalls(walls);
  const setItems = (next) => onChange({ ...room, items: next });
  const setFurniture = (next) => onChange({ ...room, furniture: next });
  const setWalls = (next) => onChange({ ...room, walls: next });
  const [dragId, setDragId] = useState(null);
  const [grab, setGrab] = useState({ x: 0, y: 0 });
  const [selectedId, setSelectedId] = useState(null);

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

  const wallRange = () => ({ min: 0, max: length });

  // A piece's outline points, plus its width/height after quarter turns
  const turnedShape = (piece) => {
    let shapePoints =
      piece.shape === "L"
        ? [
            [0, 0],
            [piece.width, 0],
            [piece.width, piece.depth],
            [piece.depth, piece.depth],
            [piece.depth, piece.length],
            [0, piece.length],
          ]
        : piece.shape === "circle"
          ? Array.from({ length: 32 }, (_, index) => {
              const angle = (index / 32) * 2 * Math.PI;
              return [
                piece.width / 2 + (piece.width / 2) * Math.cos(angle),
                piece.length / 2 + (piece.length / 2) * Math.sin(angle),
              ];
            })
          : [
              [0, 0],
              [piece.width, 0],
              [piece.width, piece.length],
              [0, piece.length],
            ];
    let turnedWidth = piece.width;
    let turnedHeight = piece.length;
    for (let turn = 0; turn < piece.turns; turn++) {
      shapePoints = shapePoints.map(([x, y]) => [turnedHeight - y, x]);
      [turnedWidth, turnedHeight] = [turnedHeight, turnedWidth];
    }
    return { points: shapePoints, width: turnedWidth, height: turnedHeight };
  };

  // The boxes a piece covers (an L desk is two boxes), placed in the room
  const boxesOf = (piece, localBoxes) => {
    let boxes =
      localBoxes ??
      (piece.shape === "L"
        ? [
            { x: 0, y: 0, width: piece.width, height: piece.depth },
            { x: 0, y: 0, width: piece.depth, height: piece.length },
          ]
        : [{ x: 0, y: 0, width: piece.width, height: piece.length }]);
    let spanWidth = piece.width;
    let spanHeight = piece.length;
    for (let turn = 0; turn < piece.turns; turn++) {
      boxes = boxes.map((box) => ({
        x: spanHeight - (box.y + box.height),
        y: box.x,
        width: box.height,
        height: box.width,
      }));
      [spanWidth, spanHeight] = [spanHeight, spanWidth];
    }
    return boxes.map((box) => ({
      ...box,
      x: box.x + piece.x,
      y: box.y + piece.y,
    }));
  };

  const pillowCount = { twin: 1, full: 2, queen: 2, king: 3, calKing: 3 };
  const pillowsFor = (bed) => {
    const count = pillowCount[bed.size] || 0;
    const pillowWidth = (bed.width - 3 * (count + 1)) / count;
    return Array.from({ length: count }, (_, index) => ({
      x: 3 + index * (pillowWidth + 3),
      y: 3,
      width: pillowWidth,
      height: 12,
    }));
  };

  const piecePoints = (piece) =>
    turnedShape(piece)
      .points.map(([x, y]) => `${px(piece.x + x)},${px(piece.y + y)}`)
      .join(" ");

  const toInches = (event, svg) => {
    const box = svg.getBoundingClientRect();
    const shrink = (px(width) + PAD) / box.width; // undo phone shrinking
    return {
      x: ((event.clientX - box.left) * shrink - PAD) / SCALE,
      y: ((event.clientY - box.top) * shrink - PAD) / SCALE,
    };
  };

  const colors = {
    window: "var(--blue)",
    door: "var(--sage)",
    closet: "var(--blush)",
  };

  const handleMove = (event) => {
    if (!dragId) return;
    const pointer = toInches(event, event.currentTarget);

    if (items.some((item) => item.id === dragId)) {
      setItems(
        items.map((item) => {
          if (item.id !== dragId) return item;
          const { edgeBefore, edgeAfter } = edgesFor(item);
          const start = Math.max(
            edgeBefore,
            Math.min(edgeAfter - item.width, pointer.y - item.width / 2),
          );
          return { ...item, start };
        }),
      );
      return;
    }
    setFurniture(
      furniture.map((piece) => {
        if (piece.id !== dragId) return piece;
        const shape = turnedShape(piece);
        const moved = {
          ...piece,
          x: clamp(pointer.x - grab.x, 0, width - shape.width),
          y: clamp(pointer.y - grab.y, 0, length - shape.height),
        };
        // Only locked (built-in) pieces block; rugs never do
        const hits = furniture.some((other) => {
          if (
            other.id === piece.id ||
            !other.locked ||
            catalog[other.type].floor ||
            catalog[piece.type].floor
          )
            return false;
          return boxesOf(moved).some((movedBox) =>
            boxesOf(other).some((otherBox) => overlaps(movedBox, otherBox)),
          );
        });
        return hits ? piece : moved;
      }),
    );
  };

  const edgesFor = (item) => {
    const range = wallRange(item.wall);
    const end = item.start + item.width;
    const others = items.filter(
      (neighbor) => neighbor.wall === item.wall && neighbor.id !== item.id,
    );
    const before = others.filter(
      (neighbor) => neighbor.start + neighbor.width <= item.start,
    );
    const after = others.filter((neighbor) => neighbor.start >= end);
    return {
      edgeBefore: Math.max(
        range.min,
        ...before.map((neighbor) => neighbor.start + neighbor.width),
      ),
      edgeAfter: Math.min(range.max, ...after.map((neighbor) => neighbor.start)),
    };
  };

  const dragged = items.find((item) => item.id === dragId);

  const draggedPiece = furniture.find((piece) => piece.id === dragId);
  const draggedSize = draggedPiece ? turnedShape(draggedPiece) : null;

  // Merge changes into a piece, then keep it inside the walls
  const keepInside = (piece) => {
    const shape = turnedShape(piece);
    return {
      ...piece,
      x: clamp(piece.x, 0, width - shape.width),
      y: clamp(piece.y, 0, length - shape.height),
    };
  };

  const pickBedSize = (sizeKey) => {
    const size = bedSizes[sizeKey];
    setFurniture(
      furniture.map((piece) =>
        piece.id === selectedId
          ? keepInside({
              ...piece,
              size: sizeKey,
              width: size.width,
              length: size.length,
            })
          : piece,
      ),
    );
  };

  const updatePiece = (id, changes) => {
    setFurniture(
      furniture.map((piece) =>
        piece.id === id ? keepInside({ ...piece, ...changes }) : piece,
      ),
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
    setFurniture(furniture.filter((piece) => piece.id !== id));
    setSelectedId(null);
  };

  // Copy a garage piece into this room with its own new id
  const addFromGarage = (garagePiece) => {
    const id = `${garagePiece.type}-${Date.now()}`;
    setFurniture([
      ...furniture,
      { ...garagePiece, id, x: 10, y: 10, turns: 0 },
    ]);
    setSelectedId(id);
  };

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
              (pieceA, pieceB) =>
                (catalog[pieceB.type].floor ? 1 : 0) -
                (catalog[pieceA.type].floor ? 1 : 0),
            )
            .map((piece) => (
              <polygon
                key={piece.id}
                points={piecePoints(piece)}
                fill={catalog[piece.type].color}
                stroke={piece.id === selectedId ? "var(--sage)" : "var(--text)"}
                strokeWidth={piece.id === selectedId ? 4 : 2}
                style={{
                  cursor: piece.locked
                    ? "default"
                    : dragId === piece.id
                      ? "grabbing"
                      : "grab",
                }}
                onPointerDown={(event) => {
                  const pointer = toInches(
                    event,
                    event.currentTarget.ownerSVGElement,
                  );
                  setGrab({ x: pointer.x - piece.x, y: pointer.y - piece.y });
                  if (!piece.locked) setDragId(piece.id);
                  setSelectedId(piece.id);
                }}
                onDoubleClick={() =>
                  !piece.locked &&
                  setFurniture(
                    furniture.map((other) =>
                      other.id === piece.id
                        ? { ...other, turns: (other.turns + 1) % 4 }
                        : other,
                    ),
                  )
                }
              />
            ))}
          {furniture
            .filter((piece) => piece.type === "bed")
            .flatMap((bed) =>
              boxesOf(bed, pillowsFor(bed)).map((pillow, index) => (
                <rect
                  key={bed.id + index}
                  x={px(pillow.x)}
                  y={px(pillow.y)}
                  width={pillow.width * SCALE}
                  height={pillow.height * SCALE}
                  rx={6}
                  fill="white"
                  stroke="var(--text)"
                  style={{ pointerEvents: "none" }}
                />
              )),
            )}

          {/* Name label in the middle of each piece */}
          {furniture.map((piece) => {
            const shape = turnedShape(piece);
            return (
              <text
                key={piece.id + "-label"}
                x={px(piece.x + shape.width / 2)}
                y={px(piece.y + shape.height / 2)}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize={11}
                fontWeight={600}
                fill="var(--text)"
                style={{ pointerEvents: "none" }}
              >
                {piece.label ?? catalog[piece.type].label}
              </text>
            );
          })}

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
          {draggedPiece && (
            <g fontSize={12} fill="var(--text)" textAnchor="middle">
              <text
                x={px(draggedPiece.x / 2)}
                y={px(draggedPiece.y + draggedSize.height / 2)}
              >
                ← {draggedPiece.x.toFixed(1)}"
              </text>
              <text
                x={px((draggedPiece.x + draggedSize.width + width) / 2)}
                y={px(draggedPiece.y + draggedSize.height / 2)}
              >
                {(width - draggedPiece.x - draggedSize.width).toFixed(1)}" →
              </text>
              <text
                x={px(draggedPiece.x + draggedSize.width / 2)}
                y={px(draggedPiece.y / 2)}
              >
                ↑ {draggedPiece.y.toFixed(1)}"
              </text>
              <text
                x={px(draggedPiece.x + draggedSize.width / 2)}
                y={px((draggedPiece.y + draggedSize.height + length) / 2)}
              >
                ↓ {(length - draggedPiece.y - draggedSize.height).toFixed(1)}"
              </text>
            </g>
          )}

          <text x={px(0)} y={px(length) + 20} fontSize={12}>
            {width}" × {length}"
          </text>
        </svg>
        {active && (
          <FurniturePanel
            furniture={furniture}
            selectedId={selectedId}
            onSelect={setSelectedId}
            onPickBedSize={pickBedSize}
            onUpdate={updatePiece}
            onAdd={addPiece}
            onRemove={removePiece}
            onSaveToGarage={onSaveToGarage}
            inventory={inventory}
            onAddFromGarage={addFromGarage}
          />
        )}
      </div>
      {active && <WallEditor walls={walls} onChange={setWalls} gap={gap} />}
    </>
  );
}

export default RoomCanvas;
