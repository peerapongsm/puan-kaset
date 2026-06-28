import type { Crop, AgeBand, Range } from "../types";

export interface FruitDose { stage: string; formula: string; kgPerTreeRange: Range; whenNote: string; }

export function recommendFruit(crop: Crop, age: AgeBand): FruitDose[] {
  const stages = crop.fruit;
  if (!stages) throw new Error(`crop ${crop.slug} has no fruit fertilizer data`);
  return stages.map((s) => ({
    stage: s.stage,
    formula: s.formula,
    kgPerTreeRange: s.kgPerTreeByAge[age],
    whenNote: s.whenNote,
  }));
}
