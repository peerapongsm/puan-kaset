import { test, expect, beforeEach, vi } from "vitest";
import { loadProfile, saveProfile, ackDisclaimer } from "./profile";

beforeEach(() => {
  const store: Record<string, string> = {};
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => store[k] ?? null,
    setItem: (k: string, v: string) => { store[k] = v; },
  });
});

test("load null before setup, round-trips after save", () => {
  expect(loadProfile()).toBeNull();
  saveProfile({ region: "northeast", interests: ["rice"], disclaimerAckAt: null });
  expect(loadProfile()?.region).toBe("northeast");
});

test("ackDisclaimer sets timestamp without mutating input", () => {
  const p = { region: "central" as const, interests: [], disclaimerAckAt: null };
  const acked = ackDisclaimer(p);
  expect(p.disclaimerAckAt).toBeNull();
  expect(acked.disclaimerAckAt).not.toBeNull();
});
