export type SoilLevel = "low" | "medium" | "high";
export type Region = "north" | "northeast" | "central" | "south";
export type CropKind = "field" | "fruit";
export type AgeBand = "young" | "mid" | "bearing";
export type Range = [number, number];

export interface FieldFertilizer {
  targetYieldKgPerRai: number;
  n: Range;
  byP: Record<SoilLevel, Range>;
  byK: Record<SoilLevel, Range>;
}

export interface FruitStage {
  stage: string;
  formula: string;
  kgPerTreeByAge: Record<AgeBand, Range>;
  whenNote: string;
}

export interface CalendarMonth {
  month: number;
  activities: string[];
  pests: string[];
}

export interface Crop {
  slug: string;
  nameTh: string;
  kind: CropKind;
  source: string;
  field?: FieldFertilizer;
  fruit?: FruitStage[];
  calendarByRegion: Record<Region, CalendarMonth[]>;
}
