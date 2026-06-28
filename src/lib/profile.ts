import type { Region } from "./types";

const KEY = "puan-kaset:profile:v1";

export interface Profile { region: Region; interests: string[]; disclaimerAckAt: string | null; }

export function loadProfile(): Profile | null {
  const raw = localStorage.getItem(KEY);
  if (!raw) return null;
  try {
    const p = JSON.parse(raw) as Profile;
    if (!["north", "northeast", "central", "south"].includes(p.region)) return null;
    return { region: p.region, interests: Array.isArray(p.interests) ? p.interests : [], disclaimerAckAt: p.disclaimerAckAt ?? null };
  } catch { return null; }
}

export function saveProfile(p: Profile): void {
  localStorage.setItem(KEY, JSON.stringify(p));
}

export function ackDisclaimer(p: Profile): Profile {
  return { ...p, disclaimerAckAt: new Date().toISOString() };
}
