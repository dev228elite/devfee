/**
 * DEV_UNIT_01 — original pixel-art mascot drawn with SVG rectangles.
 * A small metallic robot in a dark hoodie, one hand on the laptop,
 * the other holding a gold coin. Grid: 48 x 44 "pixels".
 */
type Px = [x: number, y: number, w: number, h: number, fill: string];

const C = {
  hood: '#2c3b33',
  hoodDark: '#1a241f',
  hoodLight: '#41574b',
  string: '#8a978f',
  metal: '#a8b5ac',
  metalDark: '#66756c',
  metalLight: '#e1e8e3',
  visor: '#06100b',
  visorHi: '#132219',
  eye: '#65F5A2',
  eyeDim: '#2f9e63',
  gold: '#f2c14e',
  goldDark: '#a87412',
  goldLight: '#ffe9a3',
  lid: '#1f2924',
  lidEdge: '#3a4640',
  deskTop: '#1f4d35',
  desk: '#143323',
  deskDark: '#0b1f15',
  mug: '#c4cdc7',
  mugDark: '#7d8a82',
  steam: '#3b4a42',
};

const antenna: Px[] = [[24, 1, 1, 2, C.metal]];
const antennaTip: Px[] = [[24, 0, 1, 1, C.eye]];

const hood: Px[] = [
  [20, 3, 9, 1, C.hood],
  [18, 4, 13, 1, C.hood],
  [16, 5, 17, 1, C.hood],
  [15, 6, 19, 1, C.hood],
  [14, 7, 21, 1, C.hood],
  [13, 8, 23, 13, C.hood],
  [14, 21, 21, 1, C.hood],
  // highlight
  [19, 4, 4, 1, C.hoodLight],
  [16, 5, 3, 1, C.hoodLight],
  [15, 6, 2, 1, C.hoodLight],
  [14, 7, 1, 2, C.hoodLight],
  [13, 9, 1, 6, C.hoodLight],
  // inner shadow / opening
  [19, 7, 11, 1, C.hoodDark],
  [17, 8, 15, 1, C.hoodDark],
  [16, 9, 17, 12, C.hoodDark],
  [17, 21, 15, 1, C.hoodDark],
];

const face: Px[] = [
  [19, 9, 11, 1, C.metal],
  [18, 10, 13, 10, C.metal],
  [19, 20, 11, 1, C.metalDark],
  [19, 9, 4, 1, C.metalLight],
  [18, 10, 1, 3, C.metalLight],
  [30, 12, 1, 8, C.metalDark],
  // visor
  [19, 11, 11, 7, C.visor],
  [20, 11, 3, 1, C.visorHi],
  [18, 15, 1, 1, C.metalDark],
];

// Narrowed on the inner side → stern, slightly greedy look
const eyes: Px[] = [
  [20, 13, 2, 1, C.eye],
  [20, 14, 3, 1, C.eye],
  [27, 13, 2, 1, C.eye],
  [26, 14, 3, 1, C.eye],
];

// Flat line with a smirk on one side
const mouth: Px[] = [
  [22, 16, 4, 1, C.eyeDim],
  [26, 15, 1, 1, C.eyeDim],
];

const torso: Px[] = [
  [14, 22, 21, 1, C.hood],
  [11, 23, 27, 1, C.hood],
  [10, 24, 29, 14, C.hood],
  [10, 24, 1, 10, C.hoodLight],
  [37, 24, 2, 14, C.hoodDark],
  [19, 21, 11, 2, C.hoodDark],
  [24, 23, 1, 5, C.hoodDark],
  // hoodie strings
  [21, 22, 1, 5, C.string],
  [27, 22, 1, 5, C.string],
  [21, 27, 1, 1, C.metalLight],
  [27, 27, 1, 1, C.metalLight],
];

const leftArm: Px[] = [
  [7, 25, 4, 9, C.hood],
  [7, 25, 1, 9, C.hoodLight],
  [6, 33, 5, 2, C.hoodDark],
  // hand on the laptop / keyboard
  [6, 35, 6, 2, C.metal],
  [6, 35, 6, 1, C.metalLight],
  [8, 36, 1, 1, C.metalDark],
  [10, 36, 1, 1, C.metalDark],
];

const rightArm: Px[] = [
  [37, 23, 4, 6, C.hood],
  [39, 17, 4, 7, C.hood],
  [42, 17, 1, 7, C.hoodDark],
  [38, 16, 5, 2, C.hoodDark],
];

const coin: Px[] = [
  // rim
  [39, 4, 5, 1, C.goldDark],
  [38, 5, 7, 1, C.goldDark],
  [37, 6, 9, 7, C.goldDark],
  [38, 13, 7, 1, C.goldDark],
  [39, 14, 5, 1, C.goldDark],
  // face
  [39, 5, 5, 1, C.gold],
  [38, 6, 7, 7, C.gold],
  [39, 13, 5, 1, C.gold],
  // shine
  [39, 6, 2, 1, C.goldLight],
  [38, 7, 1, 2, C.goldLight],
  // $ glyph
  [41, 6, 1, 7, C.goldDark],
  [40, 7, 3, 1, C.goldDark],
  [40, 8, 1, 1, C.goldDark],
  [40, 9, 3, 1, C.goldDark],
  [42, 10, 1, 1, C.goldDark],
  [40, 11, 3, 1, C.goldDark],
];

const rightHand: Px[] = [
  [37, 13, 7, 3, C.metal],
  [37, 13, 7, 1, C.metalLight],
  [39, 14, 1, 2, C.metalDark],
  [41, 14, 1, 2, C.metalDark],
  [36, 11, 2, 3, C.metal],
  [36, 11, 1, 1, C.metalLight],
];

const glint: Px[] = [
  [46, 2, 1, 3, C.goldLight],
  [45, 3, 3, 1, C.goldLight],
];

const laptop: Px[] = [
  [11, 28, 21, 9, C.lid],
  [11, 28, 21, 1, C.lidEdge],
  [11, 28, 1, 9, C.lidEdge],
  [8, 37, 26, 1, C.metalLight],
  [8, 38, 26, 1, C.metalDark],
];

// ">_" logo on the back of the laptop
const logo: Px[] = [
  [19, 31, 1, 1, C.eye],
  [20, 32, 1, 1, C.eye],
  [19, 33, 1, 1, C.eye],
  [21, 33, 3, 1, C.eye],
];

const mug: Px[] = [
  [37, 34, 5, 5, C.mug],
  [41, 34, 1, 5, C.mugDark],
  [37, 34, 5, 1, C.metalLight],
  [42, 35, 2, 1, C.mug],
  [43, 36, 1, 1, C.mug],
  [42, 37, 2, 1, C.mug],
  [39, 36, 1, 1, C.eye],
];

const steam: Px[] = [
  [38, 31, 1, 2, C.steam],
  [40, 30, 1, 2, C.steam],
];

const desk: Px[] = [
  [0, 39, 48, 1, C.deskTop],
  [0, 40, 48, 3, C.desk],
  [0, 43, 48, 1, C.deskDark],
];

function Rects({ px }: { px: Px[] }) {
  return (
    <>
      {px.map(([x, y, w, h, fill], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} fill={fill} />
      ))}
    </>
  );
}

export default function Mascot({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`mascot ${className}`}
      viewBox="0 0 48 44"
      shapeRendering="crispEdges"
      role="img"
      aria-label="DEVFEE mascot: a small metallic robot in a dark hoodie, typing on a laptop while holding a gold coin"
    >
      <g className="mascot-body">
        <Rects px={antenna} />
        <g className="mascot-antenna">
          <Rects px={antennaTip} />
        </g>
        <Rects px={hood} />
        <Rects px={face} />
        <g className="mascot-eyes">
          <Rects px={eyes} />
        </g>
        <Rects px={mouth} />
        <Rects px={torso} />
        <Rects px={leftArm} />
        <Rects px={rightArm} />
        <g className="mascot-coin">
          <Rects px={coin} />
        </g>
        <Rects px={rightHand} />
      </g>
      <g className="mascot-glint">
        <Rects px={glint} />
      </g>
      <Rects px={laptop} />
      <g className="mascot-logo">
        <Rects px={logo} />
      </g>
      <Rects px={mug} />
      <g className="mascot-steam">
        <Rects px={steam} />
      </g>
      <Rects px={desk} />
    </svg>
  );
}
