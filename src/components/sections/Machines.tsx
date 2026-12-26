"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Container } from "@/components/ui";

const DARK = "var(--walnut-deep)";
const EDGE = "color-mix(in oklab, var(--sand) 60%, var(--walnut))";

/** A surface sheet is glued to a board between two plates. */
const press = (
  <>
    <rect x="62" y="40" width="18" height="172" fill="var(--walnut)" />
    <rect x="320" y="40" width="18" height="172" fill="var(--walnut)" />
    <g className="press-plate">
      <rect x="140" y="50" width="14" height="92" fill="var(--sage)" />
      <rect x="246" y="50" width="14" height="92" fill="var(--sage)" />
      <rect x="92" y="138" width="216" height="22" fill="var(--forest)" />
    </g>
    <rect x="130" y="4" width="34" height="50" fill={DARK} />
    <rect x="236" y="4" width="34" height="50" fill={DARK} />
    <rect x="52" y="36" width="296" height="26" fill="var(--forest)" />
    <rect x="100" y="168" width="200" height="20" fill="var(--sand)" stroke={EDGE} />
    <rect className="press-sheet" x="100" y="160" width="200" height="8" fill={EDGE} />
    <rect x="52" y="188" width="296" height="26" fill="var(--forest)" />
  </>
);

const TEETH = Array.from({ length: 48 }, (_, i) => {
  const angle = (i * Math.PI) / 24;
  const radius = i % 2 ? 27 : 33;
  return `${(Math.cos(angle) * radius).toFixed(1)} ${(Math.sin(angle) * radius).toFixed(1)}`;
}).join("L");

/** A blade runs along the board and the offcut drops away. */
const panelSaw = (
  <>
    <rect x="30" y="16" width="340" height="12" fill="var(--walnut)" />
    <rect x="70" y="62" width="260" height="66" fill="var(--sand)" stroke={EDGE} />
    <g className="saw-offcut">
      <rect x="70" y="128" width="260" height="58" fill="var(--sand)" stroke={EDGE} />
    </g>
    <rect x="30" y="198" width="340" height="16" fill="var(--forest)" />
    <g className="saw-carriage">
      <rect x="346" y="24" width="12" height="70" fill={DARK} />
      <g transform="translate(352 128)">
        <path
          className="saw-blade"
          d={`M${TEETH}Z`}
          fill="color-mix(in oklab, var(--ivory) 70%, var(--walnut))"
        />
        <circle r="8" fill={DARK} />
      </g>
      <path d="M322 122V104a30 30 0 0 1 60 0v18Z" fill="var(--forest)" />
    </g>
  </>
);

/** The board slides under a roller that covers its raw edge with a matching strip. */
const edgeBanding = (
  <>
    <defs>
      <clipPath id="banded">
        <rect x="190" y="0" width="210" height="240" />
      </clipPath>
    </defs>
    <rect
      className="band-board"
      x="200"
      y="122"
      width="170"
      height="64"
      fill="var(--sand)"
      stroke={EDGE}
    />
    <g clipPath="url(#banded)">
      <rect
        className="band-board"
        x="200"
        y="114"
        width="170"
        height="10"
        fill="var(--forest)"
      />
    </g>
    <path d="M104 40L174 98" stroke="var(--forest)" strokeWidth="5" />
    <g className="band-reel">
      <circle cx="86" cy="58" r="34" fill="var(--forest)" />
      <circle cx="86" cy="58" r="22" fill="none" stroke="var(--sage)" strokeWidth="2" />
      <circle cx="86" cy="58" r="10" fill="var(--ivory)" />
      <path
        d="M86 28v14M86 74v14M56 58h14M102 58h14"
        stroke="var(--sage)"
        strokeWidth="2"
      />
    </g>
    <rect x="178" y="20" width="24" height="74" fill={DARK} />
    <circle cx="190" cy="94" r="20" fill="var(--walnut)" />
    <circle cx="190" cy="94" r="6" fill="var(--sand)" />
    <rect x="20" y="198" width="360" height="16" fill="var(--forest)" />
    {[40, 104, 168, 232, 296, 360].map((x) => (
      <circle key={x} cx={x} cy="193" r="7" fill="var(--walnut)" />
    ))}
  </>
);

const BITS = [106, 134, 162, 190, 218, 246, 274, 302];

/** A row of drills makes every hole in one stroke. */
const multiBoring = (
  <>
    <rect x="46" y="20" width="18" height="194" fill="var(--walnut)" />
    <rect x="344" y="20" width="18" height="194" fill="var(--walnut)" />
    <rect x="80" y="146" width="248" height="42" fill="var(--sand)" stroke={EDGE} />
    {BITS.map((x) => (
      <rect
        key={x}
        className="bore-hole"
        x={x - 4}
        y="146"
        width="8"
        height="28"
        fill={DARK}
      />
    ))}
    <g className="bore-head">
      <rect x="76" y="36" width="256" height="40" fill="var(--forest)" />
      {BITS.map((x) => (
        <g key={x}>
          <rect x={x - 8} y="76" width="16" height="12" fill={DARK} />
          <path d={`M${x - 4} 88h8v42l-4 6-4-6Z`} fill="var(--sage)" />
        </g>
      ))}
    </g>
    <rect x="36" y="188" width="336" height="26" fill="var(--forest)" />
  </>
);

const MACHINES: { name: string; text: string; drawing: ReactNode }[] = [
  {
    name: "Press machine",
    text: "Bonds the surface sheet to the board under even pressure, so it stays flat.",
    drawing: press,
  },
  {
    name: "Panel saw",
    text: "Cuts large boards into straight, square panels.",
    drawing: panelSaw,
  },
  {
    name: "Edge banding",
    text: "Seals the raw edges with a strip, for a clean finish that helps keep moisture out.",
    drawing: edgeBanding,
  },
  {
    name: "Multi boring",
    text: "Drills a whole row of holes at once, so hinges, shelves and joints line up.",
    drawing: multiBoring,
  },
];

/**
 * The workshop's machines, in the order a board meets them. Each drawing runs once when it
 * scrolls into view (see `.machine` in globals.css) and rests on its finished state.
 */
export function Machines() {
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    el.dataset.live = "";
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          target.setAttribute("data-run", "");
          observer.unobserve(target);
        }
      },
      { threshold: 0.6 },
    );
    for (const item of el.children) observer.observe(item);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-16 sm:py-20 lg:py-28">
      <Container>
        <h2 className="max-w-2xl text-3xl leading-tight tracking-tight sm:text-4xl lg:text-5xl">
          The machines in our workshop
        </h2>
        <p className="text-muted mt-4 max-w-xl text-lg">
          Four machines turn a plain board into parts that are ready to become your
          furniture.
        </p>
        <ul
          ref={list}
          className="machines mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:mt-14 lg:gap-y-16"
        >
          {MACHINES.map(({ name, text, drawing }) => (
            <li key={name} className="machine">
              <svg viewBox="0 0 400 240" aria-hidden="true" className="bg-surface w-full">
                {drawing}
              </svg>
              <h3 className="mt-5 text-2xl tracking-tight">{name}</h3>
              <p className="text-muted mt-1 max-w-md">{text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
