import type { Crop, Region, CalendarMonth } from "./types";

export function getCalendar(crop: Crop, region: Region): CalendarMonth[] {
  const months = crop.calendarByRegion[region] ?? [];
  return [...months].sort((a, b) => a.month - b.month);
}
