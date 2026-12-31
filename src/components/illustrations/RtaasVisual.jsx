export function RtaasVisual({ detailed = false }) {
  return (
    <div className="relative w-full h-full min-h-[250px] bg-[#0E0D12] flex items-center justify-center p-4 sm:p-6 overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.32]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 38% 45%, rgba(167, 139, 250, 0.09), transparent 62%)",
        }}
      />

      <svg
        viewBox="0 0 640 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 w-full h-auto max-h-[380px]"
        role="img"
        aria-label="Architecture diagram of RTaaS showing an isolated AWS VPC with IAM policies, Docker security testing modules, Flask backend with WebSocket telemetry, React monitoring dashboard, and serverless AWS Lambda and S3 PDF reporting pipeline"
      >
        <text
          x="24"
          y="26"
          fill="#71717A"
          fontFamily="JetBrains Mono, monospace"
          fontSize="9.5"
          letterSpacing="0.14em"
        >
          ISOLATED SECURITY SIMULATION ENVIRONMENT
        </text>
        <text
          x="616"
          y="26"
          textAnchor="end"
          fill="#A78BFA"
          fontFamily="JetBrains Mono, monospace"
          fontSize="9.5"
          letterSpacing="0.12em"
        >
          VPC · IAM
        </text>
        <line x1="24" y1="38" x2="616" y2="38" stroke="#27272A" strokeWidth="1" />

        {/* Outer Isolated AWS VPC Boundary */}
        <rect
          x="24"
          y="58"
          width="368"
          height="248"
          rx="12"
          fill="#121116"
          fillOpacity="0.6"
          stroke="#A78BFA"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          strokeDasharray="6 5"
        />
        <rect x="40" y="49" width="112" height="18" rx="4" fill="#0E0D12" stroke="#A78BFA" strokeOpacity="0.45" />
        <text
          x="96"
          y="61"
          textAnchor="middle"
          fill="#A78BFA"
          fontFamily="JetBrains Mono, monospace"
          fontSize="8.2"
          letterSpacing="0.12em"
        >
          AWS VPC BOUNDARY
        </text>

        {/* IAM Guard Pill */}
        <rect x="294" y="74" width="82" height="22" rx="4" fill="#A78BFA" fillOpacity="0.1" stroke="#A78BFA" strokeOpacity="0.28" />
        <text
          x="335"
          y="88"
          textAnchor="middle"
          fill="#C4B5FD"
          fontFamily="JetBrains Mono, monospace"
          fontSize="8"
          letterSpacing="0.1em"
        >
          IAM POLICY
        </text>

        {/* Docker Testing Modules */}
        <g>
          <rect x="48" y="106" width="150" height="72" rx="8" fill="#16141C" stroke="#27272A" />
          <text x="64" y="128" fill="#A78BFA" fontFamily="JetBrains Mono, monospace" fontSize="8.2" letterSpacing="0.1em">
            CONTAINERS
          </text>
          <text x="64" y="148" fill="#F5F5F5" fontFamily="Space Grotesk, sans-serif" fontSize="12" fontWeight="600">
            Docker Modules
          </text>
          <text x="64" y="164" fill="#71717A" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
            controlled tests
          </text>
        </g>

        {/* Flask API */}
        <g>
          <rect x="226" y="106" width="142" height="72" rx="8" fill="#16141C" stroke="#A78BFA" strokeOpacity="0.4" />
          <text x="242" y="128" fill="#60A5FA" fontFamily="JetBrains Mono, monospace" fontSize="8.2" letterSpacing="0.1em">
            BACKEND
          </text>
          <text x="242" y="148" fill="#F5F5F5" fontFamily="Space Grotesk, sans-serif" fontSize="12" fontWeight="600">
            Flask API
          </text>
          <text x="242" y="164" fill="#71717A" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
            orchestration
          </text>
        </g>

        <line x1="198" y1="142" x2="226" y2="142" stroke="#A78BFA" strokeWidth="1.3" strokeDasharray="4 4" className="animate-dash-flow" />

        {/* Telemetry Stream Bar */}
        <g>
          <rect x="48" y="210" width="320" height="72" rx="8" fill="#0B0A0F" stroke="#27272A" />
          <circle cx="66" cy="230" r="3" fill="#A78BFA" className="animate-node-pulse" />
          <text x="77" y="233" fill="#A1A1AA" fontFamily="JetBrains Mono, monospace" fontSize="8.5" letterSpacing="0.08em">
            WEBSOCKETS / SOCKET.IO TELEMETRY
          </text>
          {/* Minimal waveform lines */}
          <path
            d="M 64 260 H 112 L 122 246 L 134 268 L 146 252 L 158 260 H 212 L 222 244 L 234 266 L 246 255 L 258 260 H 352"
            stroke="#A78BFA"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeOpacity="0.85"
          />
          <line x1="64" y1="260" x2="352" y2="260" stroke="#27272A" strokeWidth="1" />
        </g>

        <line x1="297" y1="178" x2="297" y2="210" stroke="#A78BFA" strokeWidth="1.2" strokeDasharray="4 4" className="animate-dash-flow-slow" />

        {/* Arrows exiting VPC to Dashboard & Serverless Reporting */}
        <path d="M 392 142 H 434" stroke="#60A5FA" strokeWidth="1.3" strokeDasharray="4 4" className="animate-dash-flow" />
        <path d="M 392 246 H 434" stroke="#A78BFA" strokeWidth="1.3" strokeDasharray="4 4" className="animate-dash-flow" />

        {/* Right Top: React Dashboard */}
        <g>
          <rect x="434" y="68" width="182" height="114" rx="9" fill="#141417" stroke="#27272A" />
          <line x1="434" y1="92" x2="616" y2="92" stroke="#27272A" strokeWidth="1" />
          <circle cx="450" cy="80" r="2.5" fill="#3F3F46" />
          <circle cx="460" cy="80" r="2.5" fill="#3F3F46" />
          <circle cx="470" cy="80" r="2.5" fill="#A78BFA" />
          <text x="484" y="83" fill="#71717A" fontFamily="JetBrains Mono, monospace" fontSize="8">
            REACT DASHBOARD
          </text>

          {/* Mini UI skeleton bars */}
          <rect x="450" y="106" width="150" height="10" rx="3" fill="#27272A" />
          <rect x="450" y="126" width="70" height="40" rx="4" fill="#1C1A24" stroke="#A78BFA" strokeOpacity="0.25" />
          <rect x="530" y="126" width="70" height="40" rx="4" fill="#18181B" stroke="#27272A" />
          <text x="485" y="149" textAnchor="middle" fill="#C4B5FD" fontFamily="JetBrains Mono, monospace" fontSize="8">
            LIVE
          </text>
          <text x="565" y="149" textAnchor="middle" fill="#A1A1AA" fontFamily="JetBrains Mono, monospace" fontSize="8">
            CVSS
          </text>
        </g>

        {/* Right Bottom: Serverless Lambda + S3 Reporting */}
        <g>
          <rect x="434" y="200" width="182" height="106" rx="9" fill="#141417" stroke="#A78BFA" strokeOpacity="0.4" />
          <text x="450" y="222" fill="#A78BFA" fontFamily="JetBrains Mono, monospace" fontSize="8.2" letterSpacing="0.1em">
            SERVERLESS REPORT
          </text>
          <text x="450" y="246" fill="#F5F5F5" fontFamily="Space Grotesk, sans-serif" fontSize="13" fontWeight="600">
            Lambda → S3 PDF
          </text>
          <text x="450" y="266" fill="#A1A1AA" fontFamily="JetBrains Mono, monospace" fontSize="8.6">
            CVSS vulnerability
          </text>
          <text x="450" y="281" fill="#71717A" fontFamily="JetBrains Mono, monospace" fontSize="8.6">
            {detailed ? "automated report pipeline" : "report generation"}
          </text>
        </g>
      </svg>
    </div>
  );
}
