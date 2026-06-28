import { test, expect } from "vitest";
import { recommendFruit } from "./fruit";
import { getCrop } from "../crops";

test("durian bearing tree returns full stage plan", () => {
  const durian = getCrop("durian")!;
  const plan = recommendFruit(durian, "bearing");
  expect(plan.length).toBe(3);
  expect(plan[0].formula).toBe("15-15-15");
  expect(plan[0].kgPerTreeRange).toEqual([2, 3]);
});

test("durian young tree skips fruit-stage dose (0,0)", () => {
  const durian = getCrop("durian")!;
  const plan = recommendFruit(durian, "young");
  const fruitStage = plan.find((p) => p.stage === "บำรุงผล")!;
  expect(fruitStage.kgPerTreeRange).toEqual([0, 0]);
});
