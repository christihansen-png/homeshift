const SCALE = 3 // 1 inch = 3 pixels
const PAD = 60 // space around the room

// Turns inches into pixels on the screen
const px = (inches) => PAD + inches * SCALE

function RoomCanvas({ width, length }) {
  const closet1 = { start: width - 42.4, width: 42.4, depth: 12 }
  const window1 = { start: 20, width: 35.4 }
  const window2 = { start: 90, width: 35.4 }
  const door = { start: 2, width: 34 }
  const closet2 = { start: 60, width: 51.4 }

  // Walk around the room clockwise (in inches), starting top-left
  const corners = [
    [0, 0],
    [closet1.start, 0],
    [closet1.start, -closet1.depth],
    [width, -closet1.depth],
    [width, length],
    [0, length],
  ]

  const points = corners.map(([x, y]) => `${px(x)},${px(y)}`).join(' ')

  return (
    <svg width={px(width) + PAD} height={px(length) + PAD}>
      <polygon points={points} fill="white" stroke="var(--text)" strokeWidth={4} />

      {/* Wall 1 (top): closet 1 doors, at the back of the nook */}
      <line
        x1={px(closet1.start)} y1={px(-closet1.depth)}
        x2={px(width)} y2={px(-closet1.depth)}
        stroke="var(--blush)" strokeWidth={6}
      />

      {/* Wall 2 (right): windows. x is always width */}
      <line
        x1={px(width)} y1={px(window1.start)}
        x2={px(width)} y2={px(window1.start + window1.width)}
        stroke="var(--blue)" strokeWidth={6}
      />
      <line
        x1={px(width)} y1={px(window2.start)}
        x2={px(width)} y2={px(window2.start + window2.width)}
        stroke="var(--blue)" strokeWidth={6}
      />

      {/* Wall 4 (left): door and closet 2. x is always 0 */}
      <line
        x1={px(0)} y1={px(door.start)}
        x2={px(0)} y2={px(door.start + door.width)}
        stroke="var(--sage)" strokeWidth={6}
      />
      <line
        x1={px(0)} y1={px(closet2.start)}
        x2={px(0)} y2={px(closet2.start + closet2.width)}
        stroke="var(--blush)" strokeWidth={6}
      />

      <text x={px(0)} y={px(length) + 20} fontSize={12}>
        {width}" × {length}"
      </text>
    </svg>
  )
}

export default RoomCanvas