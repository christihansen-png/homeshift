// Directions clockwise: right, down, left, and up.
const DIRECTIONS = [
  [1, 0],
  [0, 1],
  [-1, 0],
  [0, -1],
];

// Walk around the room: go along each wall, then turn at the end.
export const cornersFromWalls = (walls) => {
  let x = 0;
  let y = 0;
  let dir = 0;
  const pts = [[0, 0]];

  walls.forEach((wall) => {
    x += DIRECTIONS[dir][0] * wall.length;
    y += DIRECTIONS[dir][1] * wall.length;
    pts.push([x, y]);
    dir = (dir + (wall.turn === "left" ? 3 : 1)) % 4;
  });

  // How far the last wall ends from the starting point (0 = closed)
  const gap = Math.hypot(x, y);
  if (gap < 0.5) pts.pop();

  // Shift everything so the top-left corner is at 0, 0
  const minX = Math.min(...pts.map((p) => p[0]));
  const minY = Math.min(...pts.map((p) => p[1]));
  const corners = pts.map(([px, py]) => [px - minX, py - minY]);

  return {
    corners,
    width: Math.max(...corners.map((c) => c[0])),
    length: Math.max(...corners.map((c) => c[1])),
    gap,
  };
};

// A plain rectangle room: 4 walls, all right turns
export const rectWalls = (w, len) => [
  { length: w, turn: "right" },
  { length: len, turn: "right" },
  { length: w, turn: "right" },
  { length: len, turn: "right" },
];
