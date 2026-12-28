import type { EstimateItem, FinishId } from "@/config/estimate";

const ROUND_TO = 5000;

/** Rough price range in rupees, rounded outwards so it never looks exact. */
export function estimatePrice(
  item: EstimateItem,
  layoutId: string,
  /** Feet, or 1 when the rates are for the whole job. */
  width: number,
  finish: FinishId,
) {
  const factor = item.layouts.find((layout) => layout.id === layoutId)?.factor ?? 1;
  const [low, high] = item.rates[finish];
  // Whole rupees first: 1.1 * 100000 is a hair above 110000 and would round up a step.
  const total = (rate: number) => Math.round(width * rate * factor);
  return {
    low: Math.floor(total(low) / ROUND_TO) * ROUND_TO,
    high: Math.ceil(total(high) / ROUND_TO) * ROUND_TO,
  };
}

export const formatRupees = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;
