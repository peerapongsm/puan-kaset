import type { Crop } from "./types";

const modules = import.meta.glob<{ default: Crop }>("../data/crops/*.json", { eager: true });

export function loadCrops(): Crop[] {
  return Object.values(modules).map((m) => m.default);
}

export function getCrop(slug: string): Crop | undefined {
  return loadCrops().find((c) => c.slug === slug);
}
