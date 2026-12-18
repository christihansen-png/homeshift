// HomeShift logo (version C): house outline + "Home" + gently tilted "Shift"
function Logo({ height = 48 }) {
  return (
    <svg
      viewBox="0 0 330 100"
      height={height}
      role="img"
      aria-label="HomeShift"
    >
      {/* House outline */}
      <g
        fill="none"
        stroke="var(--text)"
        strokeWidth={5}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M10 46 L44 14 L78 46" />
        <path d="M18 40 V80 H70 V40" />
        <path d="M60 22 V12 H68 V30" />
        <rect x={36} y={56} width={16} height={24} rx={4} />
      </g>
      {/* Little heart in the house */}
      <path
        d="M44 40 c-4 -6 -12 -2 -8 4 l8 7 l8 -7 c4 -6 -4 -10 -8 -4z"
        fill="var(--sage)"
      />
      
      {/* Words */}
      <text
        x={92}
        y={64}
        fontFamily="Quicksand, sans-serif"
        fontWeight={700}
        fontSize={40}
        fill="var(--text)"
      >
        Home
      </text>
      <text
        x={198}
        y={70}
        fontFamily="Quicksand, sans-serif"
        fontWeight={700}
        fontSize={40}
        fill="var(--sage)"
        transform="rotate(-5 240 66)"
      >
        Shift
      </text>
    </svg>
  );
}

export default Logo;