export function CarbonSchedulerVisual({ detailed = false }) {
  return (
    <div className="relative w-full h-full min-h-[260px] bg-[#0E1012] flex items-center justify-center p-4 sm:p-6 overflow-hidden">
      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.35]"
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
            "radial-gradient(circle at 50% 45%, rgba(52, 211, 153, 0.08), transparent 62%)",
        }}
      />

      <svg
        viewBox="0 0 640 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 w-full h-auto max-h-[380px]"
        role="img"
        aria-label="Architecture diagram of Carbon-Aware Serverless Scheduler connecting EventBridge, Ridge Regression ML module, FastAPI Scheduler, DynamoDB, CloudWatch, and three AWS Lambda regions"
      >
        {/* Top bar labels */}
        <text
          x="24"
          y="26"
          fill="#71717A"
          fontFamily="JetBrains Mono, monospace"
          fontSize="9.5"
          letterSpacing="0.14em"
        >
          MULTI-REGION CARBON-AWARE ROUTING
        </text>
        <text
          x="616"
          y="26"
          textAnchor="end"
          fill="#34D399"
          fontFamily="JetBrains Mono, monospace"
          fontSize="9.5"
          letterSpacing="0.12em"
        >
          AWS SAM · IaC
        </text>
        <line x1="24" y1="38" x2="616" y2="38" stroke="#27272A" strokeWidth="1" />

        {/* Left Column: EventBridge & Ridge Regression */}
        <g>
          <rect x="24" y="72" width="150" height="58" rx="8" fill="#141417" stroke="#27272A" />
          <circle cx="42" cy="94" r="3.5" fill="#60A5FA" />
          <text x="53" y="97" fill="#E4E4E7" fontFamily="Space Grotesk, sans-serif" fontSize="11.5" fontWeight="600">
            EventBridge
          </text>
          <text x="42" y="116" fill="#71717A" fontFamily="JetBrains Mono, monospace" fontSize="9">
            Periodic triggers
          </text>
        </g>

        <g>
          <rect x="24" y="160" width="150" height="72" rx="8" fill="#141417" stroke="#34D399" strokeOpacity="0.45" />
          <circle cx="42" cy="182" r="3.5" fill="#34D399" className="animate-node-pulse" />
          <text x="53" y="185" fill="#F5F5F5" fontFamily="Space Grotesk, sans-serif" fontSize="11.5" fontWeight="600">
            ML Forecasting
          </text>
          <text x="42" y="203" fill="#A1A1AA" fontFamily="JetBrains Mono, monospace" fontSize="9">
            Ridge Regression
          </text>
          <text x="42" y="218" fill="#71717A" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
            NumPy pipeline
          </text>
        </g>

        {/* Flow arrows Left -> Center */}
        <line x1="99" y1="130" x2="99" y2="160" stroke="#60A5FA" strokeWidth="1.3" strokeDasharray="4 4" className="animate-dash-flow" />
        <path d="M 174 196 H 214 V 156 H 236" stroke="#34D399" strokeWidth="1.4" strokeDasharray="5 4" className="animate-dash-flow" />
        <path d="M 174 101 H 214 V 134 H 236" stroke="#60A5FA" strokeWidth="1.2" strokeOpacity="0.7" strokeDasharray="4 4" className="animate-dash-flow-slow" />

        {/* Center Module: FastAPI Intelligent Scheduler */}
        <g>
          <rect
            x="236"
            y="84"
            width="168"
            height="116"
            rx="10"
            fill="#141618"
            stroke="#34D399"
            strokeOpacity="0.55"
            strokeWidth="1.3"
          />
          <rect x="250" y="98" width="140" height="22" rx="4" fill="#34D399" fillOpacity="0.09" stroke="#34D399" strokeOpacity="0.2" />
          <text
            x="320"
            y="112.5"
            textAnchor="middle"
            fill="#34D399"
            fontFamily="JetBrains Mono, monospace"
            fontSize="8.5"
            letterSpacing="0.12em"
          >
            SCHEDULER CORE
          </text>
          <text
            x="320"
            y="142"
            textAnchor="middle"
            fill="#F5F5F5"
            fontFamily="Space Grotesk, sans-serif"
            fontSize="14.5"
            fontWeight="600"
          >
            FastAPI Router
          </text>
          <text
            x="320"
            y="161"
            textAnchor="middle"
            fill="#A1A1AA"
            fontFamily="JetBrains Mono, monospace"
            fontSize="9"
          >
            8 REST endpoints
          </text>
          <text
            x="320"
            y="179"
            textAnchor="middle"
            fill="#71717A"
            fontFamily="JetBrains Mono, monospace"
            fontSize="8.5"
          >
            carbon-aware dispatch
          </text>
        </g>

        {/* DynamoDB State Store below Scheduler */}
        <line x1="320" y1="200" x2="320" y2="232" stroke="#60A5FA" strokeWidth="1.3" strokeDasharray="4 4" className="animate-dash-flow" />
        <g>
          <rect x="236" y="232" width="168" height="48" rx="8" fill="#141417" stroke="#27272A" />
          <rect x="252" y="246" width="16" height="20" rx="3" stroke="#60A5FA" strokeWidth="1.2" fill="#60A5FA" fillOpacity="0.1" />
          <line x1="255" y1="252" x2="265" y2="252" stroke="#60A5FA" strokeWidth="1" />
          <line x1="255" y1="257" x2="265" y2="257" stroke="#60A5FA" strokeWidth="1" />
          <text x="278" y="253" fill="#E4E4E7" fontFamily="Space Grotesk, sans-serif" fontSize="11.5" fontWeight="600">
            DynamoDB
          </text>
          <text x="278" y="268" fill="#71717A" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
            Forecasts &amp; state
          </text>
        </g>

        {/* Flow arrows Center -> 3 AWS Regions */}
        <path d="M 404 126 H 434 V 88 H 466" stroke="#34D399" strokeWidth="1.4" strokeDasharray="5 4" className="animate-dash-flow" />
        <path d="M 404 142 H 466" stroke="#60A5FA" strokeWidth="1.3" strokeDasharray="5 4" className="animate-dash-flow-slow" />
        <path d="M 404 158 H 434 V 206 H 466" stroke="#60A5FA" strokeWidth="1.2" strokeOpacity="0.6" strokeDasharray="5 4" className="animate-dash-flow-slow" />

        {/* Right Column: Three AWS Lambda Regions */}
        {[
          { y: 60, code: "eu-north-1", city: "Stockholm", accent: "#34D399", status: "ACTIVE" },
          { y: 120, code: "ap-south-1", city: "Mumbai", accent: "#60A5FA", status: "LAMBDA" },
          { y: 180, code: "us-east-1", city: "N. Virginia", accent: "#60A5FA", status: "LAMBDA" },
        ].map((region) => (
          <g key={region.code}>
            <rect
              x="466"
              y={region.y}
              width="150"
              height="48"
              rx="8"
              fill="#141417"
              stroke={region.accent === "#34D399" ? "#34D399" : "#27272A"}
              strokeOpacity={region.accent === "#34D399" ? 0.5 : 1}
            />
            <circle cx="482" cy={region.y + 24} r="3.5" fill={region.accent} />
            <text
              x="494"
              y={region.y + 20}
              fill="#F5F5F5"
              fontFamily="Space Grotesk, sans-serif"
              fontSize="11.5"
              fontWeight="600"
            >
              {region.city}
            </text>
            <text
              x="494"
              y={region.y + 35}
              fill="#71717A"
              fontFamily="JetBrains Mono, monospace"
              fontSize="8.5"
            >
              {region.code}
            </text>
            <text
              x="604"
              y={region.y + 28}
              textAnchor="end"
              fill={region.accent}
              fontFamily="JetBrains Mono, monospace"
              fontSize="8"
              letterSpacing="0.08em"
              opacity="0.85"
            >
              {region.status}
            </text>
          </g>
        ))}

        {/* Bottom observability / CI strip */}
        <line x1="24" y1="296" x2="616" y2="296" stroke="#27272A" strokeWidth="1" />
        <g>
          <text x="24" y="317" fill="#71717A" fontFamily="JetBrains Mono, monospace" fontSize="9">
            CLOUDWATCH: latency · errors · invocations · cold starts
          </text>
          <text
            x="616"
            y="317"
            textAnchor="end"
            fill="#A1A1AA"
            fontFamily="JetBrains Mono, monospace"
            fontSize="9"
          >
            {detailed ? "CI/CD: GitHub Actions → AWS SAM" : "GitHub Actions"}
          </text>
        </g>
      </svg>
    </div>
  );
}
