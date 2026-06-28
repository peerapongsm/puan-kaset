import { test, expect } from "vitest";
import { loadCrops, getCrop } from "./crops";

test("loadCrops returns crops with valid kind", () => {
  const crops = loadCrops();
  expect(crops.length).toBeGreaterThan(0);
  for (const c of crops) expect(["field", "fruit"]).toContain(c.kind);
});

test("rice is a field crop with field fertilizer data", () => {
  const rice = getCrop("rice");
  expect(rice?.kind).toBe("field");
  expect(rice?.field?.byP.low).toEqual([10, 10]);
});
