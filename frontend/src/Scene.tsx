const stars = [
  [86, 126, '#d9ff62'], [168, 88, '#8fa6ff'], [284, 142, '#ff8b77'], [406, 92, '#d9ff62'],
  [548, 148, '#8fa6ff'], [652, 106, '#ff8b77'], [112, 310, '#8fa6ff'], [222, 258, '#d9ff62'],
  [342, 334, '#ff8b77'], [612, 286, '#d9ff62'], [694, 382, '#8fa6ff'], [94, 526, '#ff8b77'],
  [236, 604, '#8fa6ff'], [424, 552, '#d9ff62'], [588, 626, '#ff8b77'], [704, 546, '#d9ff62'],
] as const;

export function Scene() {
  return (
    <div className="scene scene-svg" aria-hidden="true">
      <svg viewBox="0 0 760 760" role="presentation">
        <defs>
          <radialGradient id="sceneGlow" cx="50%" cy="48%" r="55%"><stop offset="0" stopColor="#8fa6ff" stopOpacity=".2" /><stop offset=".55" stopColor="#d9ff62" stopOpacity=".06" /><stop offset="1" stopColor="#08090b" stopOpacity="0" /></radialGradient>
          <linearGradient id="limeStroke" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f2ffad" /><stop offset=".42" stopColor="#d9ff62" /><stop offset="1" stopColor="#596c19" /></linearGradient>
          <linearGradient id="blueStroke" x1="1" y1="0" x2="0" y2="1"><stop stopColor="#b8c4ff" stopOpacity=".7" /><stop offset="1" stopColor="#5366bc" stopOpacity=".14" /></linearGradient>
          <filter id="softGlow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="9" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
        </defs>
        <circle cx="380" cy="380" r="340" fill="url(#sceneGlow)" />
        <g className="scene-stars">{stars.map(([cx, cy, fill], index) => <circle key={index} cx={cx} cy={cy} r={index % 3 === 0 ? 2.2 : 1.35} fill={fill} opacity=".65" />)}</g>
        <g className="scene-cage" fill="none" stroke="url(#blueStroke)" strokeWidth="1.2">
          <ellipse cx="380" cy="380" rx="286" ry="196" /><ellipse cx="380" cy="380" rx="286" ry="102" transform="rotate(58 380 380)" /><ellipse cx="380" cy="380" rx="286" ry="118" transform="rotate(-42 380 380)" /><circle cx="380" cy="380" r="240" opacity=".42" />
        </g>
        <g className="scene-knot" fill="none" stroke="url(#limeStroke)" strokeLinecap="round" filter="url(#softGlow)">
          <path d="M168 422C154 268 287 170 405 233c95 51 76 177-26 193-122 18-185-104-112-193 78-96 272-38 302 101 29 134-92 246-223 211-103-27-136-126-62-192 83-74 237-20 267 93" strokeWidth="24" />
          <path d="M216 534c117 46 251-16 275-125 22-101-71-166-154-119-84 47-61 161 36 177 112 19 189-75 151-168" strokeWidth="10" opacity=".58" />
        </g>
        <circle className="scene-core" cx="380" cy="380" r="31" fill="#d9ff62" opacity=".18" />
      </svg>
    </div>
  );
}
