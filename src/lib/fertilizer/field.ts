import type { Crop, SoilLevel, Range } from "../types";

export interface BagResult { material: string; kgPerRaiRange: Range; }
export interface FieldResult {
  targetN: Range; targetP2O5: Range; targetK2O: Range; bags: BagResult[];
}

const mapRange = (r: Range, f: (x: number) => number): Range => [f(r[0]), f(r[1])];

// Note: soil.n is intentionally unused in the calculation — N target is yield-driven via ff.n;
// soil-N is collected only for display on the result screen.
export function recommendField(
  crop: Crop,
  soil: { n: SoilLevel; p: SoilLevel; k: SoilLevel },
): FieldResult {
  const ff = crop.field;
  if (!ff) throw new Error(`crop ${crop.slug} has no field fertilizer data`);

  const targetN = ff.n;
  const targetP2O5 = ff.byP[soil.p];
  const targetK2O = ff.byK[soil.k];

  const kg18460 = mapRange(targetP2O5, (p) => p / 0.46);
  const kg46000 = [
    Math.max(0, (targetN[0] - kg18460[0] * 0.18) / 0.46),
    Math.max(0, (targetN[1] - kg18460[1] * 0.18) / 0.46),
  ] as Range;
  const kg00060 = mapRange(targetK2O, (k) => k / 0.6);

  return {
    targetN, targetP2O5, targetK2O,
    bags: [
      { material: "18-46-0", kgPerRaiRange: kg18460 },
      { material: "46-0-0", kgPerRaiRange: kg46000 },
      { material: "0-0-60", kgPerRaiRange: kg00060 },
    ],
  };
}
