/** Original SVG night-sky nativity artwork. Not copied from outside artwork. */
export function NativitySky({ className = "" }: { className?: string }) {
  const stars: Array<[number, number, number, number]> = [
    [40, 36, 1.2, 0.7],
    [90, 78, 0.8, 0.45],
    [150, 28, 1.4, 0.85],
    [210, 64, 0.7, 0.5],
    [280, 22, 1.1, 0.75],
    [340, 88, 0.8, 0.4],
    [410, 40, 1.5, 0.9],
    [470, 18, 0.7, 0.55],
    [530, 70, 1.0, 0.65],
    [610, 30, 1.3, 0.8],
    [680, 82, 0.8, 0.45],
    [740, 26, 1.1, 0.7],
    [820, 58, 0.9, 0.5],
    [900, 20, 1.4, 0.85],
    [980, 74, 0.7, 0.4],
    [1060, 34, 1.2, 0.75],
    [1140, 66, 0.8, 0.5],
    [70, 140, 0.7, 0.4],
    [180, 160, 1.0, 0.55],
    [250, 120, 0.6, 0.35],
    [860, 130, 0.8, 0.45],
    [960, 150, 1.1, 0.6],
    [1080, 118, 0.7, 0.4],
    [1160, 155, 0.9, 0.5],
    [30, 210, 0.6, 0.3],
    [1120, 220, 0.7, 0.35],
    [500, 48, 0.6, 0.4],
    [720, 110, 0.5, 0.3],
    [360, 180, 0.8, 0.35],
    [780, 190, 0.7, 0.3],
  ];

  return (
    <svg
      className={className}
      viewBox="0 0 1200 420"
      preserveAspectRatio="xMidYMin slice"
      aria-hidden="true"
      focusable="false"
    >
      {stars.map(([x, y, r, o], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#f7f1dc" opacity={o} />
      ))}
    </svg>
  );
}

export function BethlehemStar({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 160 150" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="bethlehem-glow" cx="50%" cy="42%" r="50%">
          <stop offset="0%" stopColor="#f6e7b2" stopOpacity="0.95" />
          <stop offset="40%" stopColor="#c9a227" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#c9a227" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="star-ray" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f8ecc0" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#c9a227" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g transform="translate(80 52)">
        <circle r="62" fill="url(#bethlehem-glow)" />
        <polygon points="0,92 -6,16 6,16" fill="url(#star-ray)" />
        <polygon
          points="0,-40 7,-11 38,-11 13,7 23,36 0,18 -23,36 -13,7 -38,-11 -7,-11"
          fill="#f3e2a4"
        />
        <polygon
          points="0,-24 4,-7 22,-7 8,3 13,20 0,10 -13,20 -8,3 -22,-7 -4,-7"
          fill="#fff8e4"
        />
      </g>
    </svg>
  );
}

export function NativityScene({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 900 300"
      role="img"
      aria-label="Silhouette of the nativity: a stable, the manger, Mary, and Joseph beneath the star"
    >
      <defs>
        <radialGradient id="stable-glow" cx="50%" cy="55%" r="50%">
          <stop offset="0%" stopColor="#f0d48a" stopOpacity="0.85" />
          <stop offset="45%" stopColor="#c9a227" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#c9a227" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1b315c" />
          <stop offset="100%" stopColor="#0c1833" />
        </linearGradient>
        <linearGradient id="side-fade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#070e22" stopOpacity="1" />
          <stop offset="12%" stopColor="#070e22" stopOpacity="0" />
          <stop offset="88%" stopColor="#070e22" stopOpacity="0" />
          <stop offset="100%" stopColor="#070e22" stopOpacity="1" />
        </linearGradient>
      </defs>

      <path
        d="M0 188 C 140 156, 250 196, 390 172 C 530 148, 650 190, 900 164 L 900 300 L 0 300 Z"
        fill="url(#ground)"
      />
      <ellipse cx="450" cy="196" rx="210" ry="92" fill="url(#stable-glow)" />

      {/* stable */}
      <g fill="#040814">
        <polygon points="292,176 450,62 608,176" />
        <polygon points="318,176 450,84 582,176" fill="#1a140c" />
        <rect x="326" y="172" width="16" height="92" />
        <rect x="558" y="172" width="16" height="92" />
        <rect x="342" y="184" width="216" height="7" />
      </g>
      <polyline
        points="292,176 450,62 608,176"
        fill="none"
        stroke="#e4cc7a"
        strokeWidth="2.5"
        strokeLinejoin="round"
        opacity="0.85"
      />

      {/* star over the stable */}
      <g transform="translate(450 42)" fill="#f6e7b2">
        <polygon points="0,-18 3.6,-4.6 17,-4.6 6,3 10.4,16 0,8 -10.4,16 -6,3 -17,-4.6 -3.6,-4.6" />
      </g>

      {/* manger */}
      <g fill="#040814">
        <path d="M414 226 h72 l-7 18 h-58 z" />
        <rect x="422" y="242" width="6" height="14" />
        <rect x="472" y="242" width="6" height="14" />
        <ellipse cx="450" cy="224" rx="18" ry="6" fill="#2a2110" />
        <circle cx="450" cy="220" r="4.5" fill="#040814" />
      </g>

      {/* Mary kneeling */}
      <g fill="#040814">
        <circle cx="384" cy="184" r="11" />
        <path d="M368 198 C 360 220, 356 244, 354 258 L 410 258 C 406 232, 400 210, 396 198 C 390 190, 374 190, 368 198 Z" />
        <path d="M374 176 C 366 188, 364 206, 370 216 L 398 212 C 400 196, 396 182, 388 174 Z" />
      </g>

      {/* Joseph standing */}
      <g fill="#040814">
        <circle cx="522" cy="162" r="11" />
        <path d="M508 176 C 502 206, 500 236, 500 258 L 546 258 C 546 232, 542 204, 536 176 C 530 168, 514 168, 508 176 Z" />
        <path d="M536 184 L 552 230" stroke="#040814" strokeWidth="6" strokeLinecap="round" />
      </g>

      {/* sheep */}
      <g fill="#040814">
        <ellipse cx="268" cy="236" rx="22" ry="13" />
        <circle cx="248" cy="228" r="8" />
        <rect x="254" y="246" width="4" height="12" />
        <rect x="278" y="246" width="4" height="12" />
        <ellipse cx="640" cy="240" rx="20" ry="12" />
        <circle cx="658" cy="232" r="8" />
        <rect x="628" y="249" width="4" height="11" />
        <rect x="648" y="249" width="4" height="11" />
      </g>

    </svg>
  );
}
