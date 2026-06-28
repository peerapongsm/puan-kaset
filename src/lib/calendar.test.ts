import { test, expect } from "vitest";
import { getCalendar } from "./calendar";
import { getCrop } from "./crops";

test("rice central calendar returns sorted month entries", () => {
  const rice = getCrop("rice")!;
  const cal = getCalendar(rice, "central");
  expect(cal.map((m) => m.month)).toEqual([5, 7]);
  expect(cal[0].pests).toContain("หอยเชอรี่");
});

test("rice north calendar empty until data added", () => {
  const rice = getCrop("rice")!;
  expect(getCalendar(rice, "north")).toEqual([]);
});
