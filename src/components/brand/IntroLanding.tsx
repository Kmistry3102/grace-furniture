"use client";

import { useLayoutEffect, useRef, useState, type RefObject } from "react";
import { getLogoPalette, LogoShape } from "./Logo";
import {
  DRAWER_PATH,
  FURNITURE_PATHS,
  GRACE_PATHS,
  LAYOUTS,
  WARDROBE_PATH,
} from "./logo-paths";

/** Milliseconds the logo holds still while the film fades to ivory behind it. */
const HOLD = 460;
const FLIGHT = 900;
const STAGGER = 26;
/** Long enough for the page text and button to finish arriving (see `.landing-*`). */
const TOTAL = 2500;

/**
 * Width of the logo in the film's closing shot, as a share of the film's width, and how
 * much it still grows during HOLD. These come from the film's camera; re-measure them if
 * the film is replaced.
 */
const LOGO_SHARE = { wide: 0.7013, tall: 0.748 };
const DRIFT = 1.0185;

const [VIEW_X, VIEW_Y, VIEW_W, VIEW_H] = LAYOUTS.stacked.viewBox.split(" ").map(Number);
const { letters, accent } = getLogoPalette("primary");
/** In flying order; the drawer and the wardrobe click in last. */
const PIECES = [
  ...[...GRACE_PATHS, ...FURNITURE_PATHS].map((d) => ({ d, color: letters })),
  { d: DRAWER_PATH, color: accent },
  { d: WARDROBE_PATH, color: accent },
];

/**
 * Takes over the logo from the film's last shot: its cut pieces come apart, fly to the
 * header and fit back together as the header logo, while the page content arrives.
 */
export function IntroLanding({ video }: { video: RefObject<HTMLVideoElement | null> }) {
  const svg = useRef<SVGSVGElement>(null);
  const [done, setDone] = useState(false);

  useLayoutEffect(() => {
    const el = svg.current;
    const film = video.current;
    const target = document.querySelector("[data-intro-logo]")?.getBoundingClientRect();
    if (!el || !film || !target?.width) return;

    const root = document.documentElement;
    root.classList.add("intro-landing");
    Object.assign(el.style, {
      left: `${target.left}px`,
      top: `${target.top}px`,
      width: `${target.width}px`,
      height: `${target.height}px`,
    });

    // Where the film shows the logo, in the header logo's own drawing units.
    const unit = VIEW_W / target.width;
    const aspect = film.videoWidth / film.videoHeight || 16 / 9;
    const filmWidth = Math.max(innerWidth, innerHeight * aspect); // object-fit: cover
    const big =
      (filmWidth * (aspect > 1 ? LOGO_SHARE.wide : LOGO_SHARE.tall)) / target.width;
    const from = {
      x: VIEW_X + (innerWidth / 2 - target.left) * unit,
      y: VIEW_Y + (innerHeight / 2 - target.top) * unit,
    };
    const home = { x: VIEW_X + VIEW_W / 2, y: VIEW_Y + VIEW_H / 2 };

    const animations = [...el.children].map((piece, i) => {
      const box = (piece as SVGGraphicsElement).getBBox();
      const cx = box.x + box.width / 2;
      const cy = box.y + box.height / 2;
      /** The whole logo centred on (x, y) at `scale`, with this piece turned about itself. */
      const pose = (x: number, y: number, scale: number, turn = 0) =>
        `translate(${x - scale * home.x}px, ${y - scale * home.y}px) scale(${scale}) ` +
        `translate(${cx}px, ${cy}px) rotate(${turn}deg) translate(${-cx}px, ${-cy}px)`;

      const leave = HOLD + i * STAGGER;
      const duration = leave + FLIGHT;
      const side = i % 2 ? 1 : -1;
      const midScale = big * 0.5;
      return piece.animate(
        [
          { transform: pose(from.x, from.y, big), opacity: 0 },
          { opacity: 1, offset: 100 / duration },
          {
            transform: pose(from.x, from.y, big * DRIFT),
            offset: HOLD / duration,
          },
          {
            transform: pose(from.x, from.y, big * DRIFT),
            offset: leave / duration,
            easing: "cubic-bezier(0.5, 0, 0.75, 0.6)",
          },
          {
            // Part way: pushed out from the middle of the logo and tumbling.
            transform: pose(
              from.x + (home.x - from.x) * 0.3 + (cx - home.x) * midScale * 0.35,
              from.y + (home.y - from.y) * 0.3 + side * VIEW_H * midScale * 0.22,
              midScale,
              side * (12 + ((i * 7) % 5) * 6),
            ),
            offset: (leave + FLIGHT * 0.42) / duration,
            easing: "cubic-bezier(0.2, 0.5, 0.2, 1)",
          },
          { transform: pose(home.x, home.y, 1), opacity: 1 },
        ],
        { duration, fill: "both" },
      );
    });

    const finish = () => root.classList.remove("intro-landing");
    const timer = setTimeout(() => {
      finish();
      setDone(true);
    }, TOTAL);
    return () => {
      clearTimeout(timer);
      animations.forEach((animation) => animation.cancel());
      finish();
    };
  }, [video]);

  if (done) return null;
  return (
    <svg
      ref={svg}
      className="intro-pieces"
      viewBox={LAYOUTS.stacked.viewBox}
      aria-hidden="true"
    >
      {PIECES.map(({ d, color }) => (
        <LogoShape key={d} d={d} color={color} />
      ))}
    </svg>
  );
}
