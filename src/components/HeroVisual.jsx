export function HeroVisual() {
  return (
    <div
      className="relative w-full max-w-[460px] mx-auto aspect-square select-none"
      aria-hidden="true"
    >
      {/* Subtle architectural frame */}
      <svg
        viewBox="0 0 440 440"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <defs>
          <radialGradient id="hero-core-glow" cx="50%" cy="50%" r="45%">
            <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.14" />
            <stop offset="60%" stopColor="#60A5FA" stopOpacity="0.03" />
            <stop offset="100%" stopColor="#0A0A0B" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="hero-line-blue" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.08" />
          </linearGradient>
        </defs>

        {/* Soft center halo */}
        <circle cx="220" cy="220" r="190" fill="url(#hero-core-glow)" />

        {/* Coordinate crosshairs */}
        <line x1="220" y1="20" x2="220" y2="420" stroke="#27272A" strokeWidth="1" strokeDasharray="3 5" />
        <line x1="20" y1="220" x2="420" y2="220" stroke="#27272A" strokeWidth="1" strokeDasharray="3 5" />

        {/* Corner registration marks */}
        <path d="M24 44 V24 H44" stroke="#3F3F46" strokeWidth="1" />
        <path d="M396 24 H416 V44" stroke="#3F3F46" strokeWidth="1" />
        <path d="M24 396 V416 H44" stroke="#3F3F46" strokeWidth="1" />
        <path d="M396 416 H416 V396" stroke="#3F3F46" strokeWidth="1" />

        {/* Outer technical orbit rings */}
        <circle
          cx="220"
          cy="220"
          r="164"
          stroke="#27272A"
          strokeWidth="1"
          strokeDasharray="4 6"
          className="animate-slow-spin"
        />
        <circle cx="220" cy="220" r="122" stroke="#27272A" strokeWidth="1" />
        <circle cx="220" cy="220" r="76" stroke="#3F3F46" strokeWidth="1" strokeOpacity="0.8" />

        {/* Subtle geometric hexagon representing distributed topology */}
        <polygon
          points="220,98 326,159 326,281 220,342 114,281 114,159"
          stroke="#3F3F46"
          strokeWidth="1"
          fill="#111113"
          fillOpacity="0.4"
        />

        {/* Interconnected neural / cloud links */}
        <g stroke="#27272A" strokeWidth="1.2">
          <line x1="220" y1="98" x2="220" y2="220" />
          <line x1="326" y1="159" x2="220" y2="220" />
          <line x1="326" y1="281" x2="220" y2="220" />
          <line x1="220" y1="342" x2="220" y2="220" />
          <line x1="114" y1="281" x2="220" y2="220" />
          <line x1="114" y1="159" x2="220" y2="220" />
        </g>

        {/* Animated active signal routes */}
        <g stroke="url(#hero-line-blue)" strokeWidth="1.4" strokeDasharray="6 6">
          <line x1="114" y1="159" x2="220" y2="220" className="animate-dash-flow" />
          <line x1="220" y1="220" x2="326" y2="159" className="animate-dash-flow" />
          <line x1="220" y1="220" x2="326" y2="281" className="animate-dash-flow-slow" />
          <line x1="114" y1="281" x2="220" y2="220" className="animate-dash-flow-slow" />
          <line x1="220" y1="98" x2="326" y2="159" className="animate-dash-flow-slow" />
          <line x1="114" y1="281" x2="220" y2="342" className="animate-dash-flow" />
        </g>

        {/* Outer ring satellite arcs */}
        <path
          d="M 220 56 A 164 164 0 0 1 356 128"
          stroke="#60A5FA"
          strokeWidth="1.5"
          strokeOpacity="0.65"
          strokeLinecap="round"
        />
        <path
          d="M 88 318 A 164 164 0 0 1 60 185"
          stroke="#3F3F46"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Vertex topology nodes */}
        {[
          { x: 220, y: 98, label: "ML", dx: 0, dy: -16, anchor: "middle", active: true },
          { x: 326, y: 159, label: "AWS", dx: 18, dy: 4, anchor: "start", active: true },
          { x: 326, y: 281, label: "ECS", dx: 18, dy: 4, anchor: "start", active: false },
          { x: 220, y: 342, label: "IaC", dx: 0, dy: 22, anchor: "middle", active: false },
          { x: 114, y: 281, label: "API", dx: -18, dy: 4, anchor: "end", active: false },
          { x: 114, y: 159, label: "LLM", dx: -18, dy: 4, anchor: "end", active: true },
        ].map((node) => (
          <g key={node.label}>
            {node.active && (
              <circle
                cx={node.x}
                cy={node.y}
                r="10"
                fill="#60A5FA"
                fillOpacity="0.12"
                className="animate-node-pulse"
              />
            )}
            <circle
              cx={node.x}
              cy={node.y}
              r="5"
              fill="#0A0A0B"
              stroke={node.active ? "#60A5FA" : "#52525B"}
              strokeWidth="1.5"
            />
            <circle
              cx={node.x}
              cy={node.y}
              r="1.8"
              fill={node.active ? "#60A5FA" : "#A1A1AA"}
            />
            <text
              x={node.x + node.dx}
              y={node.y + node.dy}
              textAnchor={node.anchor}
              fill={node.active ? "#E4E4E7" : "#71717A"}
              fontFamily="JetBrains Mono, monospace"
              fontSize="10"
              letterSpacing="0.12em"
            >
              {node.label}
            </text>
          </g>
        ))}

        {/* Central core module */}
        <g className="animate-gentle-float">
          <rect
            x="184"
            y="184"
            width="72"
            height="72"
            rx="16"
            fill="#141417"
            stroke="#60A5FA"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
          <rect
            x="194"
            y="194"
            width="52"
            height="52"
            rx="10"
            fill="#0A0A0B"
            stroke="#27272A"
            strokeWidth="1"
          />
          <text
            x="220"
            y="225"
            textAnchor="middle"
            fill="#F5F5F5"
            fontFamily="Space Grotesk, sans-serif"
            fontSize="16"
            fontWeight="600"
            letterSpacing="-0.03em"
          >
            GM<tspan fill="#60A5FA">.</tspan>
          </text>
        </g>

        {/* Minimal corner technical labels */}
        <text
          x="32"
          y="40"
          fill="#52525B"
          fontFamily="JetBrains Mono, monospace"
          fontSize="9"
          letterSpacing="0.14em"
        >
          SYS.TOPOLOGY
        </text>
        <text
          x="408"
          y="40"
          textAnchor="end"
          fill="#52525B"
          fontFamily="JetBrains Mono, monospace"
          fontSize="9"
          letterSpacing="0.14em"
        >
          CLOUD / AI
        </text>
        <text
          x="32"
          y="408"
          fill="#52525B"
          fontFamily="JetBrains Mono, monospace"
          fontSize="9"
          letterSpacing="0.14em"
        >
          BLR · 12.97°N
        </text>
        <text
          x="408"
          y="408"
          textAnchor="end"
          fill="#52525B"
          fontFamily="JetBrains Mono, monospace"
          fontSize="9"
          letterSpacing="0.14em"
        >
          2023—2027
        </text>
      </svg>
    </div>
  );
}
