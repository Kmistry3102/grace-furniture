"use client";

import { getImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";

const FINISHES = [
  { id: "forest", name: "Forest", color: "var(--forest)" },
  { id: "walnut", name: "Walnut", color: "var(--walnut)" },
  { id: "sage", name: "Sage", color: "var(--sage)" },
  { id: "ivory", name: "Ivory", color: "var(--ivory)" },
] as const;

type Finish = (typeof FINISHES)[number];

/** Must match the wide layout's media query under `.hero` in globals.css. */
const WIDE = "(min-width: 640px) and (min-aspect-ratio: 8/5)";

/** The wide picture leaves room for the text on its left; the other fills the width. */
function KitchenPicture({ finish, first }: { finish: Finish; first: boolean }) {
  const [loaded, setLoaded] = useState(first);
  const common = {
    alt: `Modular kitchen with ${finish.name.toLowerCase()} cabinets, open shelves and a tall walnut unit`,
    sizes: "100vw",
    loading: "eager",
  } as const;
  const { props: wide } = getImageProps({
    ...common,
    src: `/images/hero-kitchen-${finish.id}-wide.jpg`,
    width: 2400,
    height: 1350,
  });
  const { props: img } = getImageProps({
    ...common,
    src: `/images/hero-kitchen-${finish.id}-tall.jpg`,
    width: 1600,
    height: 1400,
    fetchPriority: first ? "high" : "auto",
  });

  return (
    <picture>
      <source media={WIDE} srcSet={wide.srcSet} sizes={wide.sizes} />
      <img
        {...img}
        alt={common.alt}
        data-loaded={loaded || undefined}
        onLoad={() => setLoaded(true)}
      />
    </picture>
  );
}

/** The hero's kitchen, with a choice of cabinet colours. Styled by `.hero-*` in globals.css. */
export function HeroKitchen() {
  // The newest picture fades in over the ones before it, once it has loaded.
  const [layers, setLayers] = useState<{ key: number; finish: Finish }[]>([
    { key: 0, finish: FINISHES[0] },
  ]);
  const current = layers[layers.length - 1];
  const choose = (finish: Finish) =>
    setLayers([...layers.slice(-2), { key: current.key + 1, finish }]);

  // A colour picked before the page became interactive is only known to the browser.
  const choices = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const picked = choices.current?.querySelector<HTMLInputElement>(":checked")?.value;
    const finish = FINISHES.find(({ id }) => id === picked);
    if (!finish || finish === FINISHES[0]) return;
    const frame = requestAnimationFrame(() =>
      setLayers((layers) => [...layers, { key: 1, finish }]),
    );
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <>
      <div className="hero-pictures landing-picture">
        {layers.map(({ key, finish }) => (
          <KitchenPicture key={key} finish={finish} first={key === 0} />
        ))}
      </div>
      <div
        ref={choices}
        role="radiogroup"
        aria-labelledby="finish-label"
        className="hero-finishes"
      >
        <p id="finish-label">Try a cabinet colour</p>
        <div>
          {FINISHES.map((finish) => (
            <label key={finish.id}>
              <input
                type="radio"
                name="finish"
                value={finish.id}
                checked={current.finish.id === finish.id}
                onChange={() => choose(finish)}
              />
              <span style={{ background: finish.color }} />
              {finish.name}
            </label>
          ))}
        </div>
      </div>
    </>
  );
}
