export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background circle with gradient */}
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#06b6d4" />
          <stop offset="50%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </linearGradient>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      
      {/* Main hexagon shape */}
      <path
        d="M60 10 L100 32.5 L100 77.5 L60 100 L20 77.5 L20 32.5 Z"
        fill="url(#logoGradient)"
        filter="url(#glow)"
      />
      
      {/* Inner geometric pattern - represents utility classes */}
      <path
        d="M60 25 L85 38.75 L85 66.25 L60 80 L35 66.25 L35 38.75 Z"
        fill="rgba(255,255,255,0.15)"
        stroke="rgba(255,255,255,0.3)"
        strokeWidth="1.5"
      />
      
      {/* Center element - represents core */}
      <rect
        x="52"
        y="52"
        width="16"
        height="16"
        rx="3"
        fill="white"
        filter="url(#glow)"
      />
      
      {/* Decorative dots - represents utilities */}
      <circle cx="60" cy="20" r="2.5" fill="white" opacity="0.9" />
      <circle cx="95" cy="35" r="2.5" fill="white" opacity="0.9" />
      <circle cx="95" cy="75" r="2.5" fill="white" opacity="0.9" />
      <circle cx="60" cy="90" r="2.5" fill="white" opacity="0.9" />
      <circle cx="25" cy="75" r="2.5" fill="white" opacity="0.9" />
      <circle cx="25" cy="35" r="2.5" fill="white" opacity="0.9" />
    </svg>
  );
}
