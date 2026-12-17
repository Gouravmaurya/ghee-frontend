/**
 * C: the phad scenes, drawn flat in the tradition's own vocabulary (bold black
 * outlines, vermilion, indigo, ochre, white dot borders). Stand-ins for the
 * commissioned painting: same panels, same crops, so the real artwork can
 * replace each one without changing the layout. All decorative (aria-hidden);
 * the captions beside them carry the meaning.
 */
const V = '#c4321b';
const I = '#21378a';
const N = '#182a6b';
const O = '#e3a33a';
const Y = '#f2c14a';
const K = '#1a0d08';
const W = '#fbf3df';
const S = '#c47a3a';

function Frame({ children, sky = I }: { children: React.ReactNode; sky?: string }) {
  return (
    <svg viewBox="0 0 400 300" className="block h-auto w-full" aria-hidden>
      <rect width="400" height="300" fill={sky} />
      {children}
      <rect x="5" y="5" width="390" height="290" fill="none" stroke={V} strokeWidth="10" />
      <rect x="14" y="14" width="372" height="272" fill="none" stroke={W} strokeWidth="2" strokeDasharray="0.1 7" strokeLinecap="round" />
    </svg>
  );
}

const Ground = ({ y = 210, fill = O }: { y?: number; fill?: string }) => (
  <path d={`M0 ${y} Q100 ${y - 14} 200 ${y} T400 ${y} V300 H0Z`} fill={fill} stroke={K} strokeWidth="3" />
);

const Sun = ({ x, y, r = 26 }: { x: number; y: number; r?: number }) => (
  <g>
    {Array.from({ length: 12 }, (_, i) => (
      <circle key={i} cx={x + Math.cos((i * Math.PI) / 6) * (r + 10)} cy={y + Math.sin((i * Math.PI) / 6) * (r + 10)} r="5" fill={Y} stroke={K} strokeWidth="2" />
    ))}
    <circle cx={x} cy={y} r={r} fill={Y} stroke={K} strokeWidth="3" />
    <circle cx={x - 8} cy={y - 4} r="2.5" fill={K} />
    <circle cx={x + 8} cy={y - 4} r="2.5" fill={K} />
    <path d={`M${x - 8} ${y + 8} Q${x} ${y + 14} ${x + 8} ${y + 8}`} fill="none" stroke={K} strokeWidth="2" />
  </g>
);

const Birds = ({ x, y }: { x: number; y: number }) => (
  <g className="phad-birds" fill="none" stroke={K} strokeWidth="2.5" strokeLinecap="round">
    <path d={`M${x} ${y} q6 -6 12 0 q6 -6 12 0`} />
    <path d={`M${x + 30} ${y - 14} q5 -5 10 0 q5 -5 10 0`} />
  </g>
);

function Cow({ x, y, flip = false }: { x: number; y: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`} stroke={K} strokeWidth="3" strokeLinejoin="round">
      <path className="phad-tail" d="M-52 -6 q-14 10 -8 34" fill="none" />
      {[-34, -18, 22, 38].map((lx) => (
        <rect key={lx} x={lx} y="10" width="9" height="34" fill={W} />
      ))}
      <ellipse cx="0" cy="0" rx="56" ry="28" fill={W} />
      <path d="M-14 -26 q10 -16 24 0" fill={W} />
      {[[-26, -6], [-6, 8], [16, -10], [30, 6], [-36, 10]].map(([cx, cy]) => (
        <circle key={`${cx}${cy}`} cx={cx} cy={cy} r="4" fill={V} stroke="none" />
      ))}
      <path d="M44 -16 q22 -8 30 8 q4 18 -12 22 q-14 0 -22 -14z" fill={W} />
      <path d="M52 -20 q-4 -16 8 -20 M66 -18 q8 -14 18 -10" fill="none" />
      <circle cx="62" cy="-4" r="3" fill={K} stroke="none" />
      <path d="M40 6 q6 12 0 20" fill="none" stroke={V} strokeWidth="5" />
    </g>
  );
}

function Pot({ x, y, s = 1, fill = V }: { x: number; y: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={K} strokeWidth="3">
      <path d="M-40 -10 q0 -34 40 -36 q40 2 40 36 q0 40 -40 42 q-40 -2 -40 -42z" fill={fill} />
      <rect x="-22" y="-56" width="44" height="12" rx="4" fill={fill} />
      <path d="M-38 -6 h76" stroke={W} strokeWidth="4" strokeDasharray="0.1 8" strokeLinecap="round" />
      <path d="M-34 8 h68" stroke={Y} strokeWidth="3" />
    </g>
  );
}

export function FortScene() {
  return (
    <Frame>
      <Sun x={300} y={70} />
      <Birds x={70} y={70} />
      <path d="M0 230 Q90 150 170 160 T400 200 V300 H0Z" fill={O} stroke={K} strokeWidth="3" />
      <g stroke={K} strokeWidth="3">
        <path d="M80 175 h170 v-50 h-14 v-10 h-10 v10 h-14 v-10 h-10 v10 h-14 v-10 h-10 v10 h-14 v-10 h-10 v10 h-14 v-10 h-10 v10 h-14 v-10 h-10 v10 h-12z" fill={V} />
        <rect x="190" y="88" width="42" height="40" fill={O} />
        <path d="M186 88 h50 l-25 -22z" fill={V} />
        {[100, 130, 160, 205].map((wx) => (
          <path key={wx} d={`M${wx} 165 v-18 q8 -12 16 0 v18z`} fill={K} />
        ))}
      </g>
      <g stroke={K} strokeWidth="2.5">
        {[
          [20, 240, 46, 34],
          [60, 250, 40, 30],
          [300, 236, 44, 36],
          [340, 248, 48, 30],
          [250, 256, 40, 26],
        ].map(([hx, hy, w, h]) => (
          <g key={hx}>
            <rect x={hx} y={hy} width={w} height={h} fill="#5b86d6" />
            <rect x={hx + w / 2 - 5} y={hy + 8} width="10" height="12" fill={N} />
          </g>
        ))}
      </g>
    </Frame>
  );
}

export function HerdScene() {
  return (
    <Frame sky="#2b46a3">
      <Sun x={70} y={80} r={22} />
      <Birds x={250} y={60} />
      <Ground y={190} />
      <Cow x={150} y={205} />
      <Cow x={290} y={232} flip />
      <g stroke={K} strokeWidth="3">
        <path d="M330 170 v-60 M330 120 q-20 -10 -30 6 M330 132 q22 -12 32 4" fill="none" />
      </g>
    </Frame>
  );
}

export function MatkaScene() {
  return (
    <Frame sky={N}>
      <path d="M320 46 a30 30 0 1 0 22 50 a24 24 0 1 1 -22 -50z" fill={W} stroke={K} strokeWidth="3" />
      {[
        [60, 50],
        [120, 90],
        [200, 40],
        [250, 100],
        [40, 130],
        [370, 150],
      ].map(([sx, sy], i) => (
        <path key={sx} className="phad-star" style={{ animationDelay: `${i * 0.4}s` }} d={`M${sx} ${sy - 7} L${sx + 2} ${sy - 2} L${sx + 7} ${sy} L${sx + 2} ${sy + 2} L${sx} ${sy + 7} L${sx - 2} ${sy + 2} L${sx - 7} ${sy} L${sx - 2} ${sy - 2}Z`} fill={Y} />
      ))}
      <Ground y={220} />
      <Pot x={110} y={228} s={0.9} />
      <Pot x={205} y={222} s={1.05} fill={O} />
      <Pot x={300} y={230} s={0.9} />
      <path d="M170 172 q35 -16 70 0" fill={W} stroke={K} strokeWidth="3" />
    </Frame>
  );
}

export function ChurnScene() {
  return (
    <Frame>
      <Sun x={340} y={60} r={18} />
      <Ground y={235} />
      <g stroke={K} strokeWidth="3" strokeLinejoin="round">
        {/* The churner: ghagra, choli, odhni, a bun. */}
        <path d="M70 250 L110 150 h44 L190 250z" fill={V} />
        <path d="M70 250 h120" stroke={O} strokeWidth="10" />
        <rect x="112" y="108" width="40" height="46" rx="8" fill={I} />
        <circle cx="132" cy="88" r="20" fill={S} />
        <circle cx="118" cy="74" r="10" fill={K} />
        <path d="M108 70 q24 -26 50 6 l14 80 l-24 -10 l-10 -60z" fill={O} />
        <circle cx="140" cy="86" r="2.5" fill={K} />
        <g className="phad-arms">
          <path d="M150 120 q30 6 72 -4" fill="none" stroke={S} strokeWidth="9" strokeLinecap="round" />
          <path d="M150 134 q32 10 72 4" fill="none" stroke={S} strokeWidth="9" strokeLinecap="round" />
        </g>
        <g className="phad-stick">
          <rect x="226" y="80" width="8" height="120" fill="#5a2a12" />
          <path d="M214 196 h32" stroke={K} strokeWidth="6" />
        </g>
        <path d="M222 116 h18 M222 138 h18" stroke={W} strokeWidth="3" />
      </g>
      <Pot x={232} y={232} s={1.1} />
    </Frame>
  );
}

export function FlameScene() {
  return (
    <Frame sky="#3a2a7a">
      <Ground y={240} fill="#d98a2c" />
      <g stroke={K} strokeWidth="3" strokeLinejoin="round">
        <path d="M110 250 v-60 q90 -40 180 0 v60z" fill={V} />
        <path d="M170 250 v-34 q30 -22 60 0 v34z" fill={K} />
        <g className="phad-flame">
          <path d="M200 240 q-26 -26 -4 -60 q2 22 14 26 q4 -16 12 -24 q14 34 -22 58z" fill={Y} />
          <path d="M200 238 q-10 -14 0 -30 q8 12 6 30z" fill="#e06b1c" />
        </g>
        <path d="M118 176 q82 40 164 0 q-6 28 -82 30 q-76 -2 -82 -30z" fill="#2a2a2a" />
        <ellipse cx="200" cy="176" rx="82" ry="12" fill={Y} />
        <path d="M150 170 q8 4 14 0 M220 172 q10 4 18 0" stroke="#d98500" />
      </g>
      <g className="phad-steam" fill="none" stroke={W} strokeWidth="3" strokeLinecap="round">
        <path d="M170 150 q-12 -16 0 -30 q12 -14 0 -30" />
        <path d="M210 146 q-12 -16 0 -30 q12 -14 0 -30" />
        <path d="M245 152 q-10 -14 0 -26" />
      </g>
    </Frame>
  );
}

export function JarScene() {
  return (
    <Frame sky={N}>
      {Array.from({ length: 16 }, (_, i) => (
        <path key={i} d={`M200 160 L${200 + Math.cos((i * Math.PI) / 8) * 260} ${160 + Math.sin((i * Math.PI) / 8) * 260}`} stroke={i % 2 ? '#2b46a3' : N} strokeWidth="26" />
      ))}
      <Ground y={250} />
      <g stroke={K} strokeWidth="3.5" strokeLinejoin="round">
        <rect x="140" y="80" width="120" height="22" rx="5" fill={O} />
        <path d="M146 102 h108 q16 0 16 22 v110 q0 18 -18 18 h-104 q-18 0 -18 -18 v-110 q0 -22 16 -22z" fill={Y} />
        <rect x="140" y="150" width="120" height="54" fill={V} />
        <path d="M200 160 q-12 16 0 30 q12 -14 0 -30z" fill={Y} />
        <path d="M160 116 v110" stroke={W} strokeWidth="5" opacity="0.6" />
      </g>
    </Frame>
  );
}

/** The road from the fort to a door, with the courier van travelling it (CSS offset-path). */
export function RoadScene() {
  const road = 'M40 230 C120 230 110 150 200 150 S300 230 360 200';
  return (
    <svg viewBox="0 0 400 260" className="block h-auto w-full" aria-hidden>
      <rect width="400" height="260" fill={I} />
      <Sun x={200} y={50} r={18} />
      <path d="M0 190 Q100 170 200 186 T400 180 V260 H0Z" fill={O} stroke={K} strokeWidth="3" />
      <path d={road} fill="none" stroke={K} strokeWidth="18" strokeLinecap="round" />
      <path d={road} fill="none" stroke={W} strokeWidth="3" strokeDasharray="8 10" />
      <g stroke={K} strokeWidth="3">
        <path d="M10 220 h56 v-36 h-8 v-6 h-6 v6 h-8 v-6 h-6 v6 h-8 v-6 h-6 v6 h-8 v-6 h-6 v6 z" fill={V} />
        <rect x="336" y="150" width="50" height="44" fill="#5b86d6" />
        <path d="M330 152 l31 -24 l31 24z" fill={V} />
        <rect x="352" y="168" width="16" height="26" fill={Y} />
      </g>
      <g className="phad-van" style={{ offsetPath: `path('${road}')` }}>
        <g transform="translate(-16 -16)" stroke={K} strokeWidth="2.5">
          <rect x="0" y="4" width="24" height="16" rx="2" fill={W} />
          <path d="M24 9 h6 l4 6 v5 h-10z" fill={Y} />
          <circle cx="7" cy="22" r="4" fill={K} />
          <circle cx="27" cy="22" r="4" fill={K} />
        </g>
      </g>
    </svg>
  );
}

/** A plate seen from above, with the dish in it: a painted stand-in for the dish photograph. */
export function Plate({ dish }: { dish: string }) {
  const fill = { Dal: '#e9a23b', Roti: '#e8c98a', Halwa: '#d98a2c', Khichdi: '#e7cf62' }[dish] ?? Y;
  return (
    <svg viewBox="0 0 200 200" className="block size-full" aria-hidden>
      <circle cx="100" cy="100" r="92" fill={W} stroke={K} strokeWidth="4" />
      <circle cx="100" cy="100" r="80" fill="none" stroke={V} strokeWidth="8" strokeDasharray="0.1 14" strokeLinecap="round" />
      <circle cx="100" cy="100" r="62" fill={fill} stroke={K} strokeWidth="3" />
      {dish === 'Roti' && <circle cx="100" cy="100" r="40" fill="none" stroke="#b07a30" strokeWidth="3" strokeDasharray="2 9" />}
      {dish === 'Dal' && <path d="M70 92 q10 -8 20 0 M110 112 q10 -8 20 0" stroke={V} strokeWidth="4" fill="none" />}
      {dish === 'Halwa' && [80, 100, 120].map((cx) => <circle key={cx} cx={cx} cy={cx === 100 ? 86 : 110} r="5" fill={W} stroke={K} strokeWidth="2" />)}
      {dish === 'Khichdi' && [74, 96, 118, 132].map((cx, i) => <circle key={cx} cx={cx} cy={90 + (i % 2) * 22} r="5" fill={W} stroke={K} strokeWidth="2" />)}
      <circle cx="100" cy="100" r="12" fill={Y} stroke={K} strokeWidth="2" />
    </svg>
  );
}
