const SCALE = 3 // 1 inch = 3 pixels
const PAD = 60 // space around the room

function RoomCanvas({ width, length }) {
  const closet1 = { start: width - 42.4, width: 42.4, depth: 12 }

  // Walk around the room clockwise (in inches), starting top-left
  const corners = [
    [0, 0],
    [closet1.start, 0], // walk to the nook
    [closet1.start, -closet1.depth], // walk into the nook
    [width, -closet1.depth], // across the back to wall 2
    [width, length], // bottom-right
    [0, length], // bottom-left
  ]

  // Turn inches into "x,y x,y x,y" pixels for SVG
  const points = corners
    .map(([x, y]) => `${PAD + x * SCALE},${PAD + y * SCALE}`)
    .join(' ')

  return (
    <svg width={width * SCALE + PAD * 2} height={length * SCALE + PAD * 2}>
      <polygon
        points={points}
        fill="white"
        stroke="var(--text)"
        strokeWidth={4}
      />

      {/* Closet 1 doors at the back of the nook */}
      <line
        x1={PAD + closet1.start * SCALE}
        y1={PAD - closet1.depth * SCALE}
        x2={PAD + width * SCALE}
        y2={PAD - closet1.depth * SCALE}
        stroke="var(--blush)"
        strokeWidth={6}
      />

      <text x={PAD} y={PAD + length * SCALE + 20} fontSize={12}>
        {width}" × {length}"
      </text>
    </svg>
  )
}

export default RoomCanvas