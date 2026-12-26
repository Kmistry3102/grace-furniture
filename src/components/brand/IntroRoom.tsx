import type { CSSProperties, ReactNode } from "react";
import { Logo } from "./Logo";

interface PartProps {
  /** Seconds after the scene starts. */
  at: number;
  /** Where the part travels from, in drawing units. */
  x?: number;
  y?: number;
  /** Starting tilt in degrees. */
  tilt?: number;
  /** `move` slides into place, `grow` rises from its base, `spread` widens from its middle. */
  kind?: "move" | "grow" | "spread";
  children: ReactNode;
}

/** A piece of furniture that arrives and settles into place. */
function Part({ at, x = 0, y = 0, tilt = 0, kind = "move", children }: PartProps) {
  const style = {
    "--x": `${x}px`,
    "--y": `${y}px`,
    "--tilt": `${tilt}deg`,
    animationDelay: `${at}s`,
  } as CSSProperties;
  return (
    <g className={`room-${kind}`} style={style}>
      {children}
    </g>
  );
}

/** [x, width, height, fill class] of each book, grouped by the shelf it stands on. */
const BOOKS: { shelf: number; books: [number, number, number, string][] }[] = [
  {
    shelf: 382,
    books: [
      [118, 18, 74, "f-ivory"],
      [138, 14, 64, "f-sage"],
      [154, 22, 80, "f-sand"],
      [178, 15, 68, "f-forest-light"],
    ],
  },
  {
    shelf: 502,
    books: [
      [250, 20, 78, "f-sage"],
      [272, 14, 66, "f-ivory"],
      [288, 18, 82, "f-forest-light"],
      [308, 14, 70, "f-sand"],
    ],
  },
  {
    shelf: 622,
    books: [
      [118, 22, 70, "f-sand"],
      [142, 14, 82, "f-ivory"],
      [158, 18, 74, "f-sage"],
    ],
  },
];

const LEAVES = [
  "M455 692C450 640 420 610 392 600c4 42 28 78 63 92Z",
  "M455 692c4-56 34-88 66-98-4 46-28 84-66 98Z",
  "M455 692c-26-46-28-98-8-140 26 40 30 96 8 140Z",
  "M455 692c-34-12-62-10-80 4 26 18 56 16 80-4Z",
  "M455 692c26-22 56-26 80-14-20 22-52 28-80 14Z",
];

/**
 * The intro's ending: a living room assembles itself, the lamp comes on, and the camera
 * flies into the framed logo, whose ivory canvas becomes the page. Everything essential
 * sits between x=400 and x=1200, which is what a phone shows. Styled by `.room-*` in globals.css.
 */
export function IntroRoom() {
  return (
    <div className="splash-room" aria-hidden="true">
      <svg className="room-scene" viewBox="0 0 1600 900">
        <defs>
          <pattern id="room-panel" width="80" height="80" patternUnits="userSpaceOnUse">
            <path d="M0 0h2v80H0Z" className="f-forest-deep" opacity=".45" />
            <path d="M2 0h1.5v80H2Z" className="f-sage" opacity=".12" />
          </pattern>
          <pattern id="room-plank" width="420" height="72" patternUnits="userSpaceOnUse">
            <path
              d="M0 0h420v2H0ZM0 36h420v2H0ZM120 0h2v36h-2ZM330 36h2v36h-2Z"
              className="f-walnut-deep"
              opacity=".4"
            />
          </pattern>
          <linearGradient id="room-shade" x2="0" y2="1">
            <stop offset="0" className="s-black" stopOpacity="0" />
            <stop offset="1" className="s-black" stopOpacity=".28" />
          </linearGradient>
          <radialGradient id="room-glow">
            <stop offset="0" className="s-sand" stopOpacity=".85" />
            <stop offset=".35" className="s-sand" stopOpacity=".32" />
            <stop offset="1" className="s-sand" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Wall and floor run far past the drawing so they fill any screen shape. */}
        <path d="M-3000-3000h7600v3690h-7600Z" className="f-forest" />
        <path d="M-3000-3000h7600v3690h-7600Z" fill="url(#room-panel)" />
        <path d="M-3000 690h7600v3000h-7600Z" className="f-wood-light" />
        <path d="M-3000 690h7600v3000h-7600Z" fill="url(#room-plank)" />
        <path d="M-3000 668h7600v22h-7600Z" className="f-forest-light" />
        <path d="M-3000 690h7600v5h-7600Z" className="f-walnut-deep" opacity=".5" />

        <Part at={0.2} kind="spread">
          <ellipse cx="800" cy="806" rx="395" ry="66" className="f-sage" />
          <ellipse
            cx="800"
            cy="806"
            rx="370"
            ry="58"
            fill="none"
            className="k-ivory"
            strokeWidth="3"
            strokeDasharray="10 8"
          />
        </Part>

        {/* Bookcase: sides, back, then shelves pushed in from alternate sides */}
        <Part at={0.5} kind="grow">
          <path d="M100 262h240v486H100Z" className="f-walnut-deep" />
        </Part>
        <Part at={0.35} y={-700}>
          <path d="M88 254h16v496H88Z" className="f-wood" />
        </Part>
        <Part at={0.45} y={-700}>
          <path d="M336 254h16v496h-16Z" className="f-wood" />
        </Part>
        {[254, 382, 502, 622, 734].map((y, i) => (
          <Part key={y} at={0.8 + i * 0.1} x={i % 2 ? 700 : -500}>
            <path d={`M88 ${y}h264v14H88Z`} className="f-wood-light" />
            <path d={`M88 ${y + 11}h264v3H88Z`} className="f-walnut-deep" opacity=".6" />
          </Part>
        ))}
        {BOOKS.map(({ shelf, books }, row) =>
          books.map(([x, w, h, fill], i) => (
            <Part
              key={`${shelf}-${x}`}
              at={1.4 + row * 0.12 + i * 0.06}
              y={-90}
              tilt={-14}
            >
              <rect x={x} y={shelf - h} width={w} height={h} rx="2" className={fill} />
              <path
                d={`M${x} ${shelf - h + 12}h${w}v4h-${w}Z`}
                className="f-walnut"
                opacity=".55"
              />
            </Part>
          )),
        )}
        <Part at={1.75} y={-90}>
          <path
            d="M262 382c-20-18-14-42 2-50v-16h24v16c16 8 22 32 2 50Z"
            className="f-sand"
          />
        </Part>
        <Part at={1.95} y={-90}>
          <circle cx="156" cy="478" r="24" className="f-ivory" />
          <circle cx="156" cy="478" r="11" className="f-walnut-deep" />
        </Part>
        <Part at={2.05} y={-90}>
          <path d="M232 588h92v34h-92Z" className="f-forest-light" />
          <path d="M264 600h28v7h-28Z" className="f-sand" />
        </Part>

        {/* Sideboard: the drawers slide shut one after another */}
        <Part at={0.6} y={500}>
          <path d="M1270 726h14v26h-14ZM1500 726h14v26h-14Z" className="f-walnut-deep" />
          <path d="M1246 568h292v162h-292Z" className="f-wood" />
          <path d="M1238 558h308v14h-308Z" className="f-wood-light" />
        </Part>
        {[0, 1, 2, 3].map((i) => {
          const x = 1256 + (i % 2) * 138;
          const y = 582 + Math.floor(i / 2) * 72;
          return (
            <Part key={i} at={1.25 + i * 0.14} x={i % 2 ? 420 : -420}>
              <rect x={x} y={y} width="134" height="66" rx="2" className="f-wood-light" />
              <rect
                x={x + 47}
                y={y + 26}
                width="40"
                height="9"
                rx="2"
                className="f-sand"
              />
            </Part>
          );
        })}
        <Part at={1.9} y={-300}>
          <path
            d="M1296 558c-26-26-16-62 4-72v-26h26v26c20 10 30 46 4 72Z"
            className="f-ivory"
          />
        </Part>
        <Part at={2.05} kind="grow">
          <path
            d="M1313 462c-4-50-24-84-44-102M1313 462c0-60 6-96 18-124M1313 462c8-44 28-70 50-82"
            fill="none"
            className="k-sage"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle cx="1267" cy="356" r="13" className="f-sand" />
          <circle cx="1333" cy="332" r="15" className="f-ivory" />
          <circle cx="1366" cy="377" r="12" className="f-sand" />
        </Part>
        <Part at={2} y={-300}>
          <rect x="1430" y="534" width="82" height="12" rx="2" className="f-sage" />
          <rect x="1424" y="546" width="92" height="12" rx="2" className="f-sand" />
        </Part>

        {/* Plant */}
        <Part at={1.1} y={-600}>
          <ellipse cx="455" cy="754" rx="48" ry="8" className="f-black" opacity=".25" />
          <path d="M418 686h74l-9 68h-56Z" className="f-ivory" />
          <path d="M414 680h82v14h-82Z" className="f-sand" />
        </Part>
        {LEAVES.map((d, i) => (
          <Part key={d} at={1.5 + i * 0.09} kind="grow">
            <path d={d} className={i % 2 ? "f-sage" : "f-leaf"} />
          </Part>
        ))}

        {/* Sofa, built from its parts */}
        <Part at={0.4} kind="spread">
          <ellipse cx="800" cy="756" rx="300" ry="13" className="f-black" opacity=".3" />
        </Part>
        <Part at={0.4} y={300}>
          <path
            d="M556 720h18l-5 36h-9ZM1026 720h18l-4 36h-9Z"
            className="f-walnut-deep"
          />
        </Part>
        <Part at={0.75} y={-760}>
          <rect
            x="560"
            y="500"
            width="480"
            height="180"
            rx="30"
            className="f-sofa-back"
          />
          <path d="M800 512v130" className="k-walnut" strokeWidth="2" opacity=".35" />
        </Part>
        <Part at={0.55} y={400}>
          <rect x="536" y="654" width="528" height="74" rx="14" className="f-sofa-back" />
          <rect x="536" y="654" width="528" height="74" rx="14" fill="url(#room-shade)" />
        </Part>
        <Part at={1.15} y={-700} tilt={-10}>
          <rect x="580" y="614" width="219" height="54" rx="17" className="f-sand" />
          <path d="M596 660h188" className="k-walnut" strokeWidth="2" opacity=".3" />
        </Part>
        <Part at={1.3} y={-700} tilt={10}>
          <rect x="801" y="614" width="219" height="54" rx="17" className="f-sand" />
          <path d="M817 660h188" className="k-walnut" strokeWidth="2" opacity=".3" />
        </Part>
        <Part at={0.95} x={-900}>
          <rect x="512" y="574" width="76" height="154" rx="28" className="f-sand" />
          <rect x="512" y="574" width="76" height="154" rx="28" fill="url(#room-shade)" />
        </Part>
        <Part at={0.95} x={900}>
          <rect x="1012" y="574" width="76" height="154" rx="28" className="f-sand" />
          <rect
            x="1012"
            y="574"
            width="76"
            height="154"
            rx="28"
            fill="url(#room-shade)"
          />
        </Part>
        <Part at={1.6} y={-600} tilt={-70}>
          <rect
            x="600"
            y="530"
            width="92"
            height="92"
            rx="16"
            transform="rotate(-9 646 576)"
            className="f-forest-light"
          />
        </Part>
        <Part at={1.75} y={-600} tilt={80}>
          <rect
            x="908"
            y="530"
            width="92"
            height="92"
            rx="16"
            transform="rotate(10 954 576)"
            className="f-walnut"
          />
        </Part>

        {/* Coffee table */}
        <Part at={1.35} y={300}>
          <path
            d="M690 792h13l-10 56h-8ZM897 792h13l5 56h-8Z"
            className="f-walnut-deep"
          />
          <ellipse cx="800" cy="796" rx="158" ry="21" className="f-walnut-deep" />
          <ellipse cx="800" cy="789" rx="158" ry="21" className="f-wood-top" />
        </Part>
        <Part at={2} y={-400}>
          <path d="M752 762h34v20c0 8-34 8-34 0Z" className="f-ivory" />
          <path
            d="M786 766c14-2 14 14 0 14"
            fill="none"
            className="k-ivory"
            strokeWidth="4"
          />
          <rect x="816" y="776" width="74" height="9" rx="2" className="f-forest" />
          <rect x="822" y="768" width="64" height="9" rx="2" className="f-sand" />
        </Part>

        {/* Floor lamp */}
        <Part at={1.2} kind="grow">
          <ellipse cx="1140" cy="752" rx="42" ry="8" className="f-walnut-deep" />
          <path d="M1137 392h6v360h-6Z" className="f-walnut-deep" />
        </Part>
        <Part at={1.7} y={-500}>
          <path d="M1106 318h68l24 88h-116Z" className="f-sand" />
        </Part>

        {/* The framed logo, hung from the ceiling line and left to swing still */}
        <g className="room-frame">
          <path d="M652 193h320v230H652Z" className="f-black" opacity=".28" />
          <path d="M640 185h320v230H640Z" className="f-wood-light" />
          <path d="M648 193h304v214H648Z" className="f-walnut-deep" />
          <path d="M654 199h292v202H654Z" className="f-ivory" />
          <g className="room-logo">
            <Logo x="700" y="250" width="200" height="100" />
          </g>
        </g>

        {/* Evening light: dim until the lamp flickers on */}
        <path d="M-3000-3000h7600v6690h-7600Z" className="room-dusk f-forest-deep" />
        <g className="room-lamp">
          <circle cx="1140" cy="396" r="430" fill="url(#room-glow)" />
          <path d="M1106 318h68l24 88h-116Z" className="f-ivory" opacity=".8" />
        </g>
      </svg>
    </div>
  );
}
