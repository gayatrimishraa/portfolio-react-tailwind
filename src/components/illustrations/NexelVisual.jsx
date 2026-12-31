export function NexelVisual({ detailed = false }) {
  return (
    <div className="relative w-full h-full min-h-[250px] bg-[#0D1014] flex items-center justify-center p-4 sm:p-6 overflow-hidden">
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
            "radial-gradient(circle at 65% 35%, rgba(96, 165, 250, 0.1), transparent 60%)",
        }}
      />

      <svg
        viewBox="0 0 640 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 w-full h-auto max-h-[380px]"
        role="img"
        aria-label="Architecture diagram of NEXEL showing Git repository flowing through Apache Kafka and Docker build containers on AWS ECS Fargate to AWS S3 and a Node.js reverse proxy, with Socket.IO live logs and an LLM log analyzer"
      >
        <text
          x="24"
          y="26"
          fill="#71717A"
          fontFamily="JetBrains Mono, monospace"
          fontSize="9.5"
          letterSpacing="0.14em"
        >
          GIT-TO-CLOUD DEPLOYMENT PIPELINE
        </text>
        <text
          x="616"
          y="26"
          textAnchor="end"
          fill="#60A5FA"
          fontFamily="JetBrains Mono, monospace"
          fontSize="9.5"
          letterSpacing="0.12em"
        >
          ECS FARGATE
        </text>
        <line x1="24" y1="38" x2="616" y2="38" stroke="#27272A" strokeWidth="1" />

        {/* Stage 1: Git Repo */}
        <g>
          <rect x="24" y="72" width="112" height="72" rx="8" fill="#141417" stroke="#27272A" />
          <circle cx="44" cy="96" r="4" fill="none" stroke="#60A5FA" strokeWidth="1.4" />
          <circle cx="44" cy="120" r="4" fill="#60A5FA" />
          <line x1="44" y1="100" x2="44" y2="116" stroke="#60A5FA" strokeWidth="1.2" />
          <text x="58" y="101" fill="#F5F5F5" fontFamily="Space Grotesk, sans-serif" fontSize="11.5" fontWeight="600">
            Git Push
          </text>
          <text x="58" y="121" fill="#71717A" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
            REST API
          </text>
        </g>

        <line x1="136" y1="108" x2="170" y2="108" stroke="#60A5FA" strokeWidth="1.4" strokeDasharray="5 4" className="animate-dash-flow" />

        {/* Stage 2: Kafka Queue */}
        <g>
          <rect x="170" y="72" width="116" height="72" rx="8" fill="#141417" stroke="#3F3F46" />
          <rect x="184" y="90" width="88" height="10" rx="2" fill="#60A5FA" fillOpacity="0.16" />
          <rect x="184" y="106" width="68" height="10" rx="2" fill="#60A5FA" fillOpacity="0.09" />
          <text x="228" y="132" textAnchor="middle" fill="#E4E4E7" fontFamily="Space Grotesk, sans-serif" fontSize="10.5" fontWeight="600">
            Apache Kafka
          </text>
        </g>

        <line x1="286" y1="108" x2="320" y2="108" stroke="#60A5FA" strokeWidth="1.4" strokeDasharray="5 4" className="animate-dash-flow" />

        {/* Stage 3: Docker / ECS Fargate */}
        <g>
          <rect x="320" y="64" width="142" height="88" rx="9" fill="#14171D" stroke="#60A5FA" strokeOpacity="0.55" strokeWidth="1.3" />
          <text x="391" y="83" textAnchor="middle" fill="#60A5FA" fontFamily="JetBrains Mono, monospace" fontSize="8.2" letterSpacing="0.12em">
            ISOLATED BUILD
          </text>
          <text x="391" y="108" textAnchor="middle" fill="#F5F5F5" fontFamily="Space Grotesk, sans-serif" fontSize="13.5" fontWeight="600">
            Docker Runtime
          </text>
          <text x="391" y="126" textAnchor="middle" fill="#A1A1AA" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
            AWS ECS Fargate
          </text>
          <text x="391" y="140" textAnchor="middle" fill="#71717A" fontFamily="JetBrains Mono, monospace" fontSize="8">
            Redis · MongoDB
          </text>
        </g>

        <line x1="462" y1="108" x2="496" y2="108" stroke="#60A5FA" strokeWidth="1.4" strokeDasharray="5 4" className="animate-dash-flow" />

        {/* Stage 4: S3 & Reverse Proxy */}
        <g>
          <rect x="496" y="72" width="120" height="72" rx="8" fill="#141417" stroke="#27272A" />
          <text x="556" y="96" textAnchor="middle" fill="#F5F5F5" fontFamily="Space Grotesk, sans-serif" fontSize="11.5" fontWeight="600">
            AWS S3
          </text>
          <line x1="516" y1="106" x2="596" y2="106" stroke="#27272A" strokeWidth="1" />
          <text x="556" y="123" textAnchor="middle" fill="#A1A1AA" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
            Node Proxy
          </text>
          <text x="556" y="135" textAnchor="middle" fill="#71717A" fontFamily="JetBrains Mono, monospace" fontSize="7.8">
            subdomains
          </text>
        </g>

        {/* Vertical telemetry line down to terminal */}
        <line x1="391" y1="152" x2="391" y2="188" stroke="#60A5FA" strokeWidth="1.2" strokeDasharray="4 4" className="animate-dash-flow-slow" />

        {/* Live Logging Terminal */}
        <g>
          <rect x="24" y="188" width="386" height="122" rx="9" fill="#0B0C0E" stroke="#27272A" />
          <line x1="24" y1="212" x2="410" y2="212" stroke="#27272A" strokeWidth="1" />
          <circle cx="40" cy="200" r="3" fill="#3F3F46" />
          <circle cx="52" cy="200" r="3" fill="#3F3F46" />
          <circle cx="64" cy="200" r="3" fill="#60A5FA" />
          <text x="80" y="203" fill="#71717A" fontFamily="JetBrains Mono, monospace" fontSize="8.5" letterSpacing="0.08em">
            socket.io://build-logs
          </text>

          <text x="40" y="234" fill="#71717A" fontFamily="JetBrains Mono, monospace" fontSize="9.2">
            &gt; [kafka] event dispatched: build_queued
          </text>
          <text x="40" y="253" fill="#A1A1AA" fontFamily="JetBrains Mono, monospace" fontSize="9.2">
            &gt; [docker] container image compiled
          </text>
          <text x="40" y="272" fill="#60A5FA" fontFamily="JetBrains Mono, monospace" fontSize="9.2">
            &gt; [s3] static artifacts uploaded
          </text>
          <text x="40" y="291" fill="#E4E4E7" fontFamily="JetBrains Mono, monospace" fontSize="9.2">
            &gt; [proxy] subdomain route ready
          </text>
          <rect x="216" y="281" width="6" height="11" fill="#60A5FA" className="animate-terminal-blink" />
        </g>

        {/* Connector Terminal -> LLM Log Analyzer */}
        <line x1="410" y1="248" x2="444" y2="248" stroke="#60A5FA" strokeWidth="1.3" strokeDasharray="4 4" className="animate-dash-flow" />

        {/* DeepSeek LLM Analyzer Card */}
        <g>
          <rect x="444" y="188" width="172" height="122" rx="9" fill="#14171D" stroke="#60A5FA" strokeOpacity="0.4" />
          <circle cx="464" cy="212" r="4" fill="#60A5FA" className="animate-node-pulse" />
          <text x="476" y="215" fill="#60A5FA" fontFamily="JetBrains Mono, monospace" fontSize="8.8" letterSpacing="0.1em">
            LLM ANALYZER
          </text>
          <text x="460" y="242" fill="#F5F5F5" fontFamily="Space Grotesk, sans-serif" fontSize="13.5" fontWeight="600">
            DeepSeek Diagnostics
          </text>
          <text x="460" y="264" fill="#A1A1AA" fontFamily="JetBrains Mono, monospace" fontSize="8.8">
            error classification
          </text>
          <text x="460" y="280" fill="#71717A" fontFamily="JetBrains Mono, monospace" fontSize="8.8">
            fix suggestions
          </text>
          {detailed && (
            <text x="460" y="298" fill="#60A5FA" fontFamily="JetBrains Mono, monospace" fontSize="8">
              streamed diagnostics
            </text>
          )}
        </g>
      </svg>
    </div>
  );
}
