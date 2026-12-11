const nodes = [
  { x: 226, y: 242, color: '#d9ff62', delay: '0s' },
  { x: 525, y: 215, color: '#8fa6ff', delay: '-1.4s' },
  { x: 570, y: 486, color: '#ff8b77', delay: '-2.8s' },
  { x: 252, y: 540, color: '#d9ff62', delay: '-4.2s' },
] as const;

export function Scene() {
  return (
    <div className="scene scene-svg" aria-hidden="true">
      <svg viewBox="0 0 760 760" role="presentation">
        <defs>
          <radialGradient id="ambientGlow" cx="52%" cy="48%" r="52%">
            <stop offset="0" stopColor="#8fa6ff" stopOpacity=".2" />
            <stop offset=".5" stopColor="#d9ff62" stopOpacity=".075" />
            <stop offset="1" stopColor="#08090b" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="glassFace" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#242932" stopOpacity=".92" />
            <stop offset=".52" stopColor="#101319" stopOpacity=".78" />
            <stop offset="1" stopColor="#303621" stopOpacity=".46" />
          </linearGradient>
          <linearGradient id="glassEdge" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#eef5ff" stopOpacity=".5" />
            <stop offset=".42" stopColor="#8fa6ff" stopOpacity=".2" />
            <stop offset="1" stopColor="#d9ff62" stopOpacity=".56" />
          </linearGradient>
          <linearGradient id="signalLine" x1="0" y1="0" x2="1" y2="0">
            <stop stopColor="#d9ff62" stopOpacity="0" />
            <stop offset=".5" stopColor="#d9ff62" />
            <stop offset="1" stopColor="#8fa6ff" stopOpacity="0" />
          </linearGradient>
          <filter id="panelShadow" x="-45%" y="-45%" width="190%" height="190%">
            <feDropShadow dx="0" dy="28" stdDeviation="26" floodColor="#000" floodOpacity=".52" />
          </filter>
          <filter id="nodeGlow" x="-300%" y="-300%" width="700%" height="700%">
            <feGaussianBlur stdDeviation="7" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        <circle cx="390" cy="380" r="350" fill="url(#ambientGlow)" />

        <g className="scene-orbits" fill="none">
          <ellipse cx="390" cy="380" rx="290" ry="188" stroke="#8fa6ff" strokeOpacity=".17" />
          <ellipse cx="390" cy="380" rx="290" ry="188" stroke="#d9ff62" strokeOpacity=".2" transform="rotate(62 390 380)" />
          <ellipse cx="390" cy="380" rx="250" ry="116" stroke="#fff" strokeOpacity=".08" transform="rotate(-34 390 380)" />
        </g>

        <g className="scene-platform" filter="url(#panelShadow)">
          <rect x="204" y="221" width="372" height="318" rx="48" fill="#0a0c10" opacity=".44" transform="rotate(-8 390 380) translate(0 28)" />
          <rect x="204" y="221" width="372" height="318" rx="48" fill="url(#glassFace)" stroke="url(#glassEdge)" strokeWidth="1.4" transform="rotate(-8 390 380)" />
          <path d="M260 333c56-63 102-76 151-29 49 47 88 42 133-14" fill="none" stroke="url(#signalLine)" strokeWidth="2.2" strokeDasharray="8 10" className="scene-signal" />
          <path d="M255 443c54-29 98-25 137 13 51 49 96 48 142-1" fill="none" stroke="#8fa6ff" strokeOpacity=".28" strokeWidth="1.4" />
          <circle cx="311" cy="358" r="58" fill="#d9ff62" fillOpacity=".055" stroke="#d9ff62" strokeOpacity=".44" />
          <circle cx="311" cy="358" r="31" fill="#d9ff62" fillOpacity=".13" />
          <path d="M296 358l10 10 22-26" fill="none" stroke="#eaff9f" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="391" y="325" width="116" height="14" rx="7" fill="#f2f3ef" fillOpacity=".72" />
          <rect x="391" y="354" width="86" height="8" rx="4" fill="#8fa6ff" fillOpacity=".42" />
          <rect x="391" y="376" width="132" height="8" rx="4" fill="#f2f3ef" fillOpacity=".13" />
          <g transform="translate(264 444)">
            <rect width="252" height="42" rx="14" fill="#07090c" fillOpacity=".62" stroke="#fff" strokeOpacity=".08" />
            <circle cx="25" cy="21" r="5" fill="#d9ff62" />
            <rect x="44" y="16" width="104" height="10" rx="5" fill="#fff" fillOpacity=".2" />
            <rect x="180" y="14" width="50" height="14" rx="7" fill="#d9ff62" fillOpacity=".16" />
          </g>
        </g>

        <g className="scene-nodes">
          {nodes.map(node => (
            <g key={`${node.x}-${node.y}`} transform={`translate(${node.x} ${node.y})`} style={{ animationDelay: node.delay }}>
              <circle r="22" fill={node.color} opacity=".08" />
              <circle r="7" fill="#0b0d11" stroke={node.color} strokeWidth="2" />
              <circle r="3" fill={node.color} filter="url(#nodeGlow)" />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}
