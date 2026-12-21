export function PcbTracePattern() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full text-[#0f294a] opacity-[0.06]"
      viewBox="0 0 1200 560"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
    >
      {/* Horizontal & angled PCB trace bus lines */}
      <g stroke="currentColor" strokeWidth="1">
        <path d="M0 90 H240 L280 130 H520" />
        <path d="M0 112 H225 L265 152 H440" />
        <path d="M0 440 H190 L225 405 H380" />
        <path d="M720 60 H920 L960 100 H1200" />
        <path d="M780 86 H908 L948 126 H1200" />
        <path d="M760 470 H960 L1000 430 H1200" />
        <path d="M820 492 H976 L1016 452 H1200" />
        <path d="M1060 0 V180 L1100 220 V560" />
        <path d="M140 0 V140 L180 180 V300" />
        {/* Faint IC footprint outline upper-left */}
        <rect x="46" y="210" width="66" height="66" rx="3" strokeDasharray="3 3" />
        <path d="M36 226 H46 M36 243 H46 M36 260 H46" />
        <path d="M112 226 H122 M112 243 H122 M112 260 H122" />
      </g>

      {/* Tiny PCB via holes */}
      <g fill="#ffffff" stroke="currentColor" strokeWidth="1">
        <circle cx="520" cy="130" r="3.5" />
        <circle cx="440" cy="152" r="3.5" />
        <circle cx="380" cy="405" r="3.5" />
        <circle cx="720" cy="60" r="3.5" />
        <circle cx="780" cy="86" r="3.5" />
        <circle cx="760" cy="470" r="3.5" />
        <circle cx="820" cy="492" r="3.5" />
        <circle cx="180" cy="300" r="3.5" />
      </g>
    </svg>
  );
}
