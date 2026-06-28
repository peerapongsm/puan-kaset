import { test, expect } from "vitest";
import { recommendField } from "./field";
import { getCrop } from "../crops";

const round = (r: [number, number]) => r.map((x) => Math.round(x * 10) / 10) as [number, number];

test("rice low P / low K gives source target ranges", () => {
  const rice = getCrop("rice")!;
  const res = recommendField(rice, { n: "medium", p: "low", k: "low" });
  expect(res.targetP2O5).toEqual([10, 10]);
  expect(res.targetK2O).toEqual([6, 9]);
  expect(res.targetN).toEqual([8, 9]);
});

test("rice high P / high K reduces P,K to source lows", () => {
  const rice = getCrop("rice")!;
  const res = recommendField(rice, { n: "medium", p: "high", k: "high" });
  expect(res.targetP2O5).toEqual([0, 5]);
  expect(res.targetK2O).toEqual([0, 3]);
});

test("bag math: P2O5=10 -> ~21.7kg of 18-46-0", () => {
  const rice = getCrop("rice")!;
  const res = recommendField(rice, { n: "medium", p: "low", k: "low" });
  const bag = res.bags.find((b) => b.material === "18-46-0")!;
  expect(round(bag.kgPerRaiRange)).toEqual([21.7, 21.7]);
});

test("bag math: K2O low [6,9] -> 0-0-60 [10,15] kg", () => {
  const rice = getCrop("rice")!;
  const res = recommendField(rice, { n: "medium", p: "low", k: "low" });
  const bag = res.bags.find((b) => b.material === "0-0-60")!;
  expect(round(bag.kgPerRaiRange)).toEqual([10, 15]);
});

test("rice medium P / medium K: 46-0-0 range is ascending and correct", () => {
  const rice = getCrop("rice")!;
  const res = recommendField(rice, { n: "medium", p: "medium", k: "medium" });
  const ureaBag = res.bags.find((b) => b.material === "46-0-0")!;
  // Expected: urea_min=(8-3.91)/0.46≈8.88, urea_max=(9-1.96)/0.46≈15.31
  expect(round(ureaBag.kgPerRaiRange)).toEqual([8.9, 15.3]);
  // Assert range is ascending
  expect(ureaBag.kgPerRaiRange[0]).toBeLessThanOrEqual(ureaBag.kgPerRaiRange[1]);
  // Assert all bags have ascending ranges as a defensive check
  res.bags.forEach((bag) => {
    expect(bag.kgPerRaiRange[0]).toBeLessThanOrEqual(bag.kgPerRaiRange[1]);
  });
});
