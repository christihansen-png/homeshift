const SCALE = 40 // 1 foot = 40 pixels

function RoomCanvas({ width, length }) {
  const roomWidth = width * SCALE
  const roomLength = length * SCALE

  return (
    <svg width={roomWidth + 40} height={roomLength + 40}>
      <rect
        x={20}
        y={20}
        width={roomWidth}
        height={roomLength}
        fill="white"
        stroke="var(--text)"
        strokeWidth={4}
      />
      <text x={20} y={14} fontSize={12}>
        {width} ft × {length} ft
      </text>
    </svg>
  )
}

export default RoomCanvas