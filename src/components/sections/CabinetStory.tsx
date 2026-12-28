"use client";

import { useEffect, useRef } from "react";

const STEPS = [
  { title: "Drawn", text: "It starts with your room and its measurements, on paper." },
  { title: "Cut", text: "Every panel is cut for that one drawing." },
  { title: "Joined", text: "The panels come together into a solid cabinet." },
  { title: "Finished", text: "Doors, drawers and worktop go on, in your colours." },
] as const;

type Point = readonly [x: number, y: number, z: number];

/** Isometric projection: x runs down to the right, y (the front) down to the left, z up. */
const project = ([x, y, z]: Point) =>
  [(x - y) * 0.866, (x + y) * 0.5 - z].map((n) => Math.round(n * 10) / 10);
const face = (...points: Point[]) =>
  `M${points.map((p) => project(p).join(" ")).join("L")}Z`;

interface Part {
  from: Point;
  to: Point;
  color: string;
  /** Where the part waits before it is fitted, relative to its final place. */
  away: Point;
  /** Scroll progress at which it appears, and at which it moves home. */
  appears: number;
  fits: number;
  /** Handle drawn on the front, as [x0, z0, x1, z1]. */
  handle?: readonly [number, number, number, number];
}

const WOOD = "color-mix(in oklab, var(--sand) 82%, var(--walnut))";
const wood = (from: Point, to: Point, away: Point, i: number): Part => ({
  from,
  to,
  color: WOOD,
  away,
  appears: 0.2 + i * 0.022,
  fits: 0.46 + i * 0.03,
});
const front = (from: Point, to: Point, i: number, handle: Part["handle"]): Part => ({
  from,
  to,
  color: "color-mix(in oklab, var(--forest) 74%, var(--sage))",
  away: [0, 130, 0],
  appears: 0.68 + i * 0.03,
  fits: 0.7 + i * 0.035,
  handle,
});

/** Back to front, which is also the order they are painted in. */
const PARTS: Part[] = [
  wood([0, 0, 0], [240, 6, 170], [0, -95, 0], 0),
  wood([8, 6, 0], [232, 120, 8], [0, 0, -85], 1),
  wood([0, 6, 0], [8, 120, 170], [-105, 0, 0], 2),
  wood([116, 6, 8], [124, 120, 170], [0, 0, 105], 3),
  wood([232, 6, 0], [240, 120, 170], [105, 0, 0], 4),
  front([1, 120, 1], [119, 128, 169], 0, [104, 70, 108, 116]),
  front([121, 120, 1], [239, 128, 70], 1, [160, 50, 200, 54]),
  front([121, 120, 72], [239, 128, 120], 2, [160, 101, 200, 105]),
  front([121, 120, 122], [239, 128, 169], 3, [160, 150, 200, 154]),
  {
    from: [-5, -3, 170],
    to: [245, 135, 180],
    color: "color-mix(in oklab, var(--ivory) 88%, var(--sand))",
    away: [0, 0, 110],
    appears: 0.8,
    fits: 0.84,
  },
];

const SIZE: Point = [240, 128, 180];
const [W, D, H] = SIZE;
/** The twelve edges of the finished cabinet, for the drawing. */
const EDGES: [Point, Point][] = [0, 1, 2].flatMap((axis) =>
  [0, 1, 2, 3].map((i): [Point, Point] => {
    const a = [0, 0, 0];
    a[(axis + 1) % 3] = i & 1 ? SIZE[(axis + 1) % 3] : 0;
    a[(axis + 2) % 3] = i & 2 ? SIZE[(axis + 2) % 3] : 0;
    const b = [...a];
    b[axis] = SIZE[axis];
    return [a as unknown as Point, b as unknown as Point];
  }),
);
const DIMENSIONS: [Point, Point, string][] = [
  [[0, D + 26, 0], [W, D + 26, 0], "Width"],
  [[W + 26, D, 0], [W + 26, 0, 0], "Depth"],
  [[-22, D, 0], [-22, D, H], "Height"],
];
const line = (a: Point, b: Point) => `M${project(a).join(" ")}L${project(b).join(" ")}`;

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (n: number) => 1 - (1 - n) ** 3;

/**
 * A cabinet that builds itself as the visitor scrolls: drawn, cut, joined, finished.
 * The server renders it finished, so it still makes sense without scripts, and it stays
 * finished for visitors who prefer reduced motion (see `.cabinet-story` in globals.css).
 */
export function CabinetStory() {
  const section = useRef<HTMLElement>(null);
  const parts = useRef<SVGGElement>(null);
  const drawing = useRef<SVGGElement>(null);
  const steps = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const root = section.current;
    const stage = root?.firstElementChild;
    const partsEl = parts.current;
    const drawingEl = drawing.current;
    const stepsEl = steps.current;
    if (!root || !stage || !partsEl || !drawingEl || !stepsEl) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const draw = () => {
      frame = 0;
      const box = root.getBoundingClientRect();
      // How far the pinned stage has travelled down its section.
      const pinned = stage.getBoundingClientRect();
      const p = reduced.matches
        ? 1
        : clamp((pinned.top - box.top) / (box.height - pinned.height));
      PARTS.forEach((part, i) => {
        const el = partsEl.children[i] as SVGGElement;
        const left = 1 - ease(clamp((p - part.fits) / 0.12));
        const [x, y] = project([
          part.away[0] * left,
          part.away[1] * left,
          part.away[2] * left,
        ]);
        el.style.transform = `translate(${x}px, ${y}px)`;
        el.style.opacity = String(clamp((p - part.appears) / 0.05));
      });
      const drawn = reduced.matches ? 1 : clamp(p / 0.16 + 0.25);
      drawingEl.style.strokeDashoffset = String(1 - drawn);
      drawingEl.style.opacity = String(1 - clamp((p - 0.42) / 0.1));
      const active = Math.min(3, p < 0.2 ? 0 : p < 0.45 ? 1 : p < 0.68 ? 2 : 3);
      [...stepsEl.children].forEach((el, i) =>
        el.toggleAttribute("data-active", i === active),
      );
    };
    const request = () => {
      frame ||= requestAnimationFrame(draw);
    };
    root.dataset.live = "";
    draw();
    addEventListener("scroll", request, { passive: true });
    addEventListener("resize", request);
    reduced.addEventListener("change", request);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", request);
      removeEventListener("resize", request);
      reduced.removeEventListener("change", request);
    };
  }, []);

  return (
    <section ref={section} aria-label="How a piece is made" className="cabinet-story">
      <div className="cabinet-stage">
        <ol ref={steps} className="cabinet-steps">
          {STEPS.map((step) => (
            <li key={step.title}>
              <h3 className="text-3xl leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                {step.title}
              </h3>
              <p className="mt-2 max-w-sm text-base sm:text-lg">{step.text}</p>
            </li>
          ))}
        </ol>
        <svg
          viewBox="-250 -285 580 590"
          role="img"
          aria-label="A cabinet with green doors and drawers, shown coming together from its separate panels"
          className="cabinet-drawing"
        >
          <g ref={drawing} fill="none" stroke="var(--sand)" strokeWidth={1.5}>
            {EDGES.map(([a, b]) => (
              <path key={line(a, b)} d={line(a, b)} pathLength={1} />
            ))}
            {DIMENSIONS.map(([a, b, label]) => {
              const [x0, y0] = project(a);
              const [x1, y1] = project(b);
              const upright = label === "Height";
              return (
                <g key={label}>
                  <path d={line(a, b)} pathLength={1} strokeWidth={1} />
                  <text
                    x={(x0 + x1) / 2 + (upright ? -8 : label === "Width" ? -10 : 10)}
                    y={(y0 + y1) / 2 + (upright ? 0 : 20)}
                    textAnchor={label === "Depth" ? "start" : "end"}
                    fill="var(--sand)"
                    stroke="none"
                    fontSize={15}
                  >
                    {label}
                  </text>
                </g>
              );
            })}
          </g>
          <g ref={parts}>
            {PARTS.map(({ from, to, color, handle }, i) => {
              const [x0, y0, z0] = from;
              const [x1, y1, z1] = to;
              const shade = (amount: number) =>
                `color-mix(in oklab, ${color} ${amount}%, var(--walnut-deep))`;
              return (
                <g key={i} strokeWidth={0.6} strokeLinejoin="round">
                  <path
                    d={face([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1])}
                    fill={`color-mix(in oklab, ${color} 88%, var(--ivory))`}
                  />
                  <path
                    d={face([x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1])}
                    fill={shade(66)}
                  />
                  <path
                    d={face([x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1])}
                    fill={shade(92)}
                    stroke={shade(60)}
                  />
                  {handle && (
                    <path
                      d={face(
                        [handle[0], y1, handle[1]],
                        [handle[2], y1, handle[1]],
                        [handle[2], y1, handle[3]],
                        [handle[0], y1, handle[3]],
                      )}
                      fill="var(--sand)"
                    />
                  )}
                </g>
              );
            })}
          </g>
        </svg>
      </div>
    </section>
  );
}
