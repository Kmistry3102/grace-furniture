/**
 * Prices behind the "quick estimate" questions.
 *
 * THESE RATES ARE SAMPLES. Replace them with the real ones, then set `ratesConfirmed` to
 * true. Until then the questions show only while developing, never on the live site.
 */
export const ratesConfirmed = false;

export const showEstimate = ratesConfirmed || process.env.NODE_ENV === "development";

export const FINISHES = [
  { id: "essential", name: "Essential", text: "Laminate: practical and easy to clean" },
  { id: "premium", name: "Premium", text: "Acrylic: smooth, with a high gloss" },
  { id: "signature", name: "Signature", text: "PU or veneer: our finest surfaces" },
] as const;

export type FinishId = (typeof FINISHES)[number]["id"];

export interface EstimateItem {
  id: "kitchen" | "wardrobe" | "tv-unit" | "full-home";
  name: string;
  layoutQuestion: string;
  layoutHint?: string;
  /** `factor` multiplies the price, for layouts that take more work. */
  layouts: { id: string; name: string; factor: number }[];
  /** Width in feet. Leave it out to skip the question and price the whole job. */
  width?: { question: string; hint: string; min: number; max: number; start: number };
  /** Lowest and highest price in rupees: per foot of width, or for the whole job. */
  rates: Record<FinishId, [low: number, high: number]>;
}

export const ESTIMATE_ITEMS: EstimateItem[] = [
  {
    id: "kitchen",
    name: "Modular kitchen",
    layoutQuestion: "What shape is your kitchen?",
    layouts: [
      { id: "straight", name: "Straight", factor: 1 },
      { id: "l-shape", name: "L-shape", factor: 1.05 },
      { id: "u-shape", name: "U-shape", factor: 1.1 },
      { id: "parallel", name: "Parallel", factor: 1 },
    ],
    width: {
      question: "How long is the counter?",
      hint: "Add up every side that has a counter. A rough guess is fine.",
      min: 5,
      max: 35,
      start: 12,
    },
    rates: {
      essential: [10000, 13000],
      premium: [14000, 18000],
      signature: [19000, 25000],
    },
  },
  {
    id: "wardrobe",
    name: "Wardrobe",
    layoutQuestion: "Which doors would you like?",
    layouts: [
      { id: "hinged", name: "Hinged doors", factor: 1 },
      { id: "sliding", name: "Sliding doors", factor: 1.15 },
    ],
    width: {
      question: "How wide is the wardrobe?",
      hint: "Measure along the wall. A rough guess is fine.",
      min: 3,
      max: 20,
      start: 7,
    },
    rates: {
      essential: [8000, 10500],
      premium: [11000, 14500],
      signature: [15000, 20000],
    },
  },
  {
    id: "tv-unit",
    name: "TV unit",
    layoutQuestion: "Which style would you like?",
    layouts: [
      { id: "low", name: "Low cabinet", factor: 1 },
      { id: "full-wall", name: "Full wall", factor: 1.8 },
    ],
    width: {
      question: "How wide is the TV unit?",
      hint: "Measure along the wall. A rough guess is fine.",
      min: 3,
      max: 16,
      start: 7,
    },
    rates: {
      essential: [5000, 7000],
      premium: [7500, 10000],
      signature: [10500, 14000],
    },
  },
  {
    id: "full-home",
    name: "Full home furniture",
    layoutQuestion: "How big is your home?",
    layoutHint:
      "Includes the modular kitchen, a wardrobe and bed for each bedroom, and a TV unit.",
    layouts: [
      { id: "2-bhk", name: "2 BHK", factor: 1 },
      { id: "3-bhk", name: "3 BHK", factor: 1.35 },
    ],
    rates: {
      essential: [400000, 550000],
      premium: [600000, 800000],
      signature: [850000, 1150000],
    },
  },
];
