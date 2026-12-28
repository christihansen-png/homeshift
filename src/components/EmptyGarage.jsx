// Cute empty-garage picture: open garage, nobody home but a lonely dust bunny
function EmptyGarage({ width = 240 }) {
  return (
    <svg
      viewBox="0 0 240 180"
      width={width}
      role="img"
      aria-label="An empty garage with a lonely dust bunny"
    >
      <g
        stroke="var(--text)"
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        
        {/* Garage body */}
        <rect x="40" y="62" width="160" height="100" fill="var(--cream)" />
        {/* Roof */}
        <path d="M28 70 L120 20 L212 70 Z" fill="var(--pale-blush)" />
        {/* Dark inside (nothing here!) */}
        <rect x="62" y="88" width="116" height="74" fill="var(--walnut)" />
        {/* Rolled-up door with slats */}
        <rect x="62" y="88" width="116" height="24" fill="white" />
        <path d="M62 96 H178 M62 104 H178" strokeWidth={2} />
        {/* Ground */}
        <path d="M16 162 H224" />
      </g>
      {/* Sage heart in the roof */}
      <path
        d="M120 58 C104 48 108 34 116 38 C118 39 120 42 120 44 C120 42 122 39 124 38 C132 34 136 48 120 58 Z"
        fill="var(--sage)"
      />

      {/* Lonely dust bunny */}
      <g stroke="var(--text)" strokeWidth={1.5}>
        <ellipse cx="112" cy="136" rx="4" ry="9" fill="white" />
        <ellipse cx="128" cy="136" rx="4" ry="9" fill="white" />
        <ellipse cx="120" cy="150" rx="17" ry="11" fill="white" />
        <circle cx="114" cy="148" r="2" fill="var(--text)" stroke="none" />
        <circle cx="126" cy="148" r="2" fill="var(--text)" stroke="none" />
        <circle cx="110" cy="153" r="2.5" fill="var(--blush)" stroke="none" />
        <circle cx="130" cy="153" r="2.5" fill="var(--blush)" stroke="none" />
        <path
          d="M117 153 Q120 155 123 153"
          fill="none"
          stroke="var(--text)"
          strokeWidth={1.5}
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

export default EmptyGarage;