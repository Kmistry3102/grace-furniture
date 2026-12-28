"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Button, Container } from "@/components/ui";
import {
  ESTIMATE_ITEMS,
  FINISHES,
  ratesConfirmed,
  type EstimateItem,
  type FinishId,
} from "@/config/estimate";
import { siteConfig } from "@/config/site";
import { ROUTES } from "@/constants";
import { estimatePrice, formatRupees } from "@/lib/estimate";
import { sectionTitle } from "./styles";

/** Small outline drawings: furniture from the front, kitchen shapes from above. */
const DRAWINGS: Record<string, string> = {
  kitchen: "M4 6h40v12H4zM17 6v12M31 6v12M4 28h40v16H4zM2 28h44M17 28v16M31 28v16",
  wardrobe: "M8 4h32v38H8zM24 4v38M21 20v6M27 20v6M12 42v3M36 42v3",
  "tv-unit": "M10 8h28v18H10zM4 32h40v10H4zM17 32v10M31 32v10",
  straight: "M4 6h40v11H4z",
  "l-shape": "M4 6h40v11H15v27H4z",
  "u-shape": "M4 6h40v38H33V17H15v27H4z",
  parallel: "M4 6h40v11H4zM4 33h40v11H4z",
  hinged: "M8 4h32v40H8zM24 4v40M21 21v6M27 21v6",
  sliding: "M4 4h40v40H4zM22 4v40M26 4v40M9 24h8M12 21l-3 3 3 3M39 24h-8M36 21l3 3-3 3",
  "full-home": "M4 22 24 5l20 17M9 18v26h30V18M20 44V30h8v14",
  "2-bhk": "M4 8h40v32H4zM24 8v32M24 24h20",
  "3-bhk": "M4 8h40v32H4zM18 8v32M18 24h26M31 8v16",
  low: "M4 30h40v12H4zM17 30v12M31 30v12",
  "full-wall": "M4 4h40v40H4zM14 4v40M34 4v40M14 32h20M17 12h14v11H17z",
};

function Choice({
  drawing,
  name,
  text,
  onClick,
}: {
  drawing?: string;
  name: string;
  text?: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="border-line bg-background hover:border-accent focus-visible:outline-accent flex min-h-16 cursor-pointer items-center gap-4 border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 sm:p-5"
    >
      {drawing && (
        <svg
          viewBox="0 0 48 48"
          aria-hidden="true"
          className="text-accent size-12 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
        >
          <path d={DRAWINGS[drawing]} />
        </svg>
      )}
      <span>
        <span className="block text-lg leading-snug font-semibold">{name}</span>
        {text && <span className="text-muted block">{text}</span>}
      </span>
    </button>
  );
}

const linkButton =
  "bg-accent text-accent-foreground inline-flex min-h-12 items-center justify-center px-6 py-3 text-center text-[13px] tracking-[0.16em] uppercase hover:opacity-90";

/** A few quick questions, then a rough price range. Prices live in src/config/estimate.ts. */
export function Estimate() {
  const [step, setStep] = useState(0);
  const [item, setItem] = useState<EstimateItem>(ESTIMATE_ITEMS[0]);
  const [layout, setLayout] = useState("");
  const [width, setWidth] = useState(0);
  const [finish, setFinish] = useState<FinishId>("essential");
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  // Each answer replaces the question, so take keyboard and screen reader users along.
  useEffect(() => {
    if (moved.current) heading.current?.focus({ preventScroll: true });
  }, [step]);

  const goTo = (next: number) => {
    moved.current = true;
    setStep(next);
  };

  const ask = (question: string, answers: ReactNode, hint?: string) => (
    <>
      <h3
        ref={heading}
        tabIndex={-1}
        className="text-2xl tracking-tight outline-none sm:text-3xl"
      >
        {question}
      </h3>
      {hint && <p className="text-muted mt-2">{hint}</p>}
      <div className="mt-6">{answers}</div>
    </>
  );

  const result = () => {
    const { low, high } = estimatePrice(item, layout, item.width ? width : 1, finish);
    const range = `${formatRupees(low)} – ${formatRupees(high)}`;
    const layoutName = item.layouts.find(({ id }) => id === layout)?.name;
    const finishName = FINISHES.find(({ id }) => id === finish)?.name;
    const summary = [
      item.name,
      layoutName,
      item.width && `${width} ft`,
      `${finishName} finish`,
    ]
      .filter(Boolean)
      .join(", ");
    const { phone, whatsapp } = siteConfig.contact;
    const message = `Hello ${siteConfig.name}, I would like an exact quote.\n${summary}\nWebsite estimate: ${range}`;

    return ask(
      "Your rough estimate",
      <>
        <p className="text-accent text-3xl leading-tight font-semibold tracking-tight sm:text-5xl">
          {range}
        </p>
        <p className="mt-4 text-lg">{summary}</p>
        {item.layoutHint && <p className="mt-2 max-w-xl">{item.layoutHint}</p>}
        <p className="text-muted mt-2 max-w-xl">
          This is a guide, not a final price. The exact cost depends on your measurements,
          materials and fittings.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {whatsapp ? (
            <a
              className={linkButton}
              href={`https://wa.me/${whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get an exact quote on WhatsApp
            </a>
          ) : (
            <a
              className={linkButton}
              href={phone ? `tel:${phone.replace(/[^\d+]/g, "")}` : ROUTES.contact}
            >
              {phone ? "Call for an exact quote" : "Contact us for an exact quote"}
            </a>
          )}
          <Button variant="outline" size="lg" onClick={() => goTo(0)}>
            Start again
          </Button>
        </div>
      </>,
    );
  };

  const { width: size } = item;
  const questions = [
    () =>
      ask(
        "What would you like us to make?",
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {ESTIMATE_ITEMS.map((option) => (
            <Choice
              key={option.id}
              drawing={option.id}
              name={option.name}
              onClick={() => {
                setItem(option);
                setWidth(option.width?.start ?? 0);
                goTo(1);
              }}
            />
          ))}
        </div>,
      ),
    () =>
      ask(
        item.layoutQuestion,
        <div className="grid gap-3 sm:grid-cols-2">
          {item.layouts.map(({ id, name }) => (
            <Choice
              key={id}
              drawing={id}
              name={name}
              onClick={() => {
                setLayout(id);
                goTo(2);
              }}
            />
          ))}
        </div>,
        item.layoutHint,
      ),
    size &&
      (() =>
        ask(
          size.question,
          <>
            <p className="text-accent text-4xl font-semibold" aria-hidden="true">
              {width} ft
            </p>
            <input
              type="range"
              aria-label={size.question}
              aria-valuetext={`${width} feet`}
              min={size.min}
              max={size.max}
              value={width}
              onChange={(event) => setWidth(Number(event.target.value))}
              className="accent-forest mt-2 h-11 w-full max-w-xl cursor-pointer"
            />
            <div className="text-muted flex max-w-xl justify-between" aria-hidden="true">
              <span>{size.min} ft</span>
              <span>{size.max} ft</span>
            </div>
            <Button size="lg" className="mt-6" onClick={() => goTo(step + 1)}>
              Next
            </Button>
          </>,
          size.hint,
        )),
    () =>
      ask(
        "Which finish do you prefer?",
        <div className="grid gap-3 md:grid-cols-3">
          {FINISHES.map(({ id, name, text }) => (
            <Choice
              key={id}
              name={name}
              text={text}
              onClick={() => {
                setFinish(id);
                goTo(step + 1);
              }}
            />
          ))}
        </div>,
      ),
  ].filter((question) => !!question);

  return (
    <div className="bg-surface">
      <Container className="py-16 sm:py-20 lg:py-24">
        <h2 className={sectionTitle}>Get a rough price in 30 seconds</h2>
        <p className="text-muted mt-4 max-w-xl text-lg">
          Answer a few quick questions. No phone number needed.
        </p>
        {!ratesConfirmed && (
          <p className="border-walnut mt-6 border-l-4 pl-4">
            Sample prices. Only visible while developing, until the real rates are set in
            src/config/estimate.ts.
          </p>
        )}
        <div className="mt-8 min-h-[26rem] sm:min-h-80 lg:mt-12">
          {step < questions.length && (
            <div className="mb-6 max-w-xl">
              <div className="flex min-h-11 items-center justify-between">
                <p className="text-muted">
                  Question {step + 1} of {questions.length}
                </p>
                {step > 0 && (
                  <button
                    type="button"
                    onClick={() => goTo(step - 1)}
                    className="min-h-11 cursor-pointer px-3 underline underline-offset-4"
                  >
                    Back
                  </button>
                )}
              </div>
              <div className="bg-line h-1" aria-hidden="true">
                <div
                  className="bg-accent h-full transition-[width] duration-300 motion-reduce:transition-none"
                  style={{ width: `${((step + 1) / questions.length) * 100}%` }}
                />
              </div>
            </div>
          )}
          {(questions[step] ?? result)()}
        </div>
      </Container>
    </div>
  );
}
