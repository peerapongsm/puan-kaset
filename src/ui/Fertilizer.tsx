import { useState } from "react";
import { loadCrops } from "../lib/crops";
import { recommendField, type FieldResult } from "../lib/fertilizer/field";
import { recommendFruit, type FruitDose } from "../lib/fertilizer/fruit";
import type { Crop, SoilLevel, AgeBand } from "../lib/types";

type FStep = "crop-pick" | "soil-input" | "age-pick";

const CROP_ICONS: Record<string, string> = {
  rice:       "🌾",
  maize:      "🌽",
  cassava:    "🥔",
  sugarcane:  "🎋",
  durian:     "🍈",
  mango:      "🥭",
  mangosteen: "🫐",
  rambutan:   "🍒",
  pomelo:     "🍊",
};

const SOIL_LABELS: { value: SoilLevel; label: string }[] = [
  { value: "low",    label: "ต่ำ" },
  { value: "medium", label: "ปานกลาง" },
  { value: "high",   label: "สูง" },
];

const AGE_OPTIONS: { value: AgeBand; label: string; sub: string }[] = [
  { value: "young",   label: "1–3 ปี",             sub: "ต้นอ่อน" },
  { value: "mid",     label: "4–7 ปี",             sub: "ต้นโต" },
  { value: "bearing", label: "ให้ผลแล้ว (>7 ปี)", sub: "ต้นที่ให้ผลเต็มที่" },
];

interface Props {
  onFieldResult: (crop: Crop, result: FieldResult, soilN: SoilLevel) => void;
  onFruitResult: (crop: Crop, doses: FruitDose[]) => void;
  onBack: () => void;
}

export function Fertilizer({ onFieldResult, onFruitResult, onBack }: Props) {
  const crops = loadCrops();

  const [step, setStep]       = useState<FStep>("crop-pick");
  const [crop, setCrop]       = useState<Crop | null>(null);
  const [soilN, setSoilN]     = useState<SoilLevel>("medium");
  const [soilP, setSoilP]     = useState<SoilLevel>("medium");
  const [soilK, setSoilK]     = useState<SoilLevel>("medium");
  const [showKitInfo, setShowKitInfo] = useState(false);

  function handleCropPick(c: Crop) {
    setCrop(c);
    setSoilN("medium");
    setSoilP("medium");
    setSoilK("medium");
    setShowKitInfo(false);
    setStep(c.kind === "field" ? "soil-input" : "age-pick");
  }

  function handleNoSoilKit() {
    setSoilN("medium");
    setSoilP("medium");
    setSoilK("medium");
    setShowKitInfo(true);
  }

  function handleSoilSubmit() {
    if (!crop) return;
    const result = recommendField(crop, { n: soilN, p: soilP, k: soilK });
    onFieldResult(crop, result, soilN);
  }

  function handleAgeSubmit(age: AgeBand) {
    if (!crop) return;
    const doses = recommendFruit(crop, age);
    onFruitResult(crop, doses);
  }

  /* ── Step 1: Crop picker ── */
  if (step === "crop-pick") {
    return (
      <div className="screen">
        <div className="screen-header">
          <div className="app-logo">คำนวณปุ๋ย</div>
          <div className="app-tagline">เลือกพืชที่คุณปลูก</div>
        </div>

        <div className="screen-body">
          <div className="crop-pick-grid">
            {crops.map((c) => (
              <button
                key={c.slug}
                className="btn-crop"
                onClick={() => handleCropPick(c)}
              >
                <span className="btn-crop-icon">
                  {CROP_ICONS[c.slug] ?? "🌿"}
                </span>
                <span className="btn-crop-name">{c.nameTh}</span>
              </button>
            ))}
          </div>

          <div className="spacer" />

          <button className="btn btn-outline btn-sm" onClick={onBack}>
            ← กลับหน้าหลัก
          </button>
        </div>
      </div>
    );
  }

  /* ── Step 2a: Soil input (field crops) ── */
  if (step === "soil-input" && crop) {
    return (
      <div className="screen">
        <div className="screen-header">
          <div className="app-logo">
            {CROP_ICONS[crop.slug] ?? "🌿"} {crop.nameTh}
          </div>
          <div className="app-tagline">กรอกค่าดินจากชุดตรวจดิน</div>
        </div>

        <div className="screen-body">
          <div className="soil-form">
            <div className="soil-row">
              <div className="soil-label">ไนโตรเจน (N)</div>
              <select
                className="soil-select"
                value={soilN}
                onChange={(e) => setSoilN(e.target.value as SoilLevel)}
              >
                {SOIL_LABELS.map(({ value, label }) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </div>

            <div className="soil-row">
              <div className="soil-label">ฟอสฟอรัส (P)</div>
              <select
                className="soil-select"
                value={soilP}
                onChange={(e) => setSoilP(e.target.value as SoilLevel)}
              >
                {SOIL_LABELS.map(({ value, label }) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </div>

            <div className="soil-row">
              <div className="soil-label">โพแทสเซียม (K)</div>
              <select
                className="soil-select"
                value={soilK}
                onChange={(e) => setSoilK(e.target.value as SoilLevel)}
              >
                {SOIL_LABELS.map(({ value, label }) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </div>
          </div>

          {/* No soil-kit affordance */}
          <div className="soil-tip">
            <div className="soil-tip-row">
              <span>ไม่มีชุดตรวจดิน?</span>
              <button className="btn-text" onClick={handleNoSoilKit}>
                ใช้ค่ากลาง (ปานกลางทั้งหมด)
              </button>
            </div>
            {showKitInfo && (
              <div className="soil-kit-info">
                ✅ ตั้งค่ากลาง (ปานกลาง) เรียบร้อยแล้ว
                <br />
                <strong>รับชุดตรวจดินฟรี:</strong> ติดต่อ กรมพัฒนาที่ดิน
                หรือสำนักงานเกษตรอำเภอในพื้นที่ของคุณ
              </div>
            )}
            {!showKitInfo && (
              <div className="soil-kit-hint">
                รับชุดตรวจดินฟรี: กรมพัฒนาที่ดิน / สำนักงานเกษตรอำเภอ
              </div>
            )}
          </div>

          <div className="spacer" />

          <button className="btn" onClick={handleSoilSubmit}>
            คำนวณปุ๋ย →
          </button>

          <button
            className="btn btn-outline btn-sm"
            onClick={() => setStep("crop-pick")}
          >
            ← เลือกพืชใหม่
          </button>
        </div>
      </div>
    );
  }

  /* ── Step 2b: Age pick (fruit crops) ── */
  if (step === "age-pick" && crop) {
    return (
      <div className="screen">
        <div className="screen-header">
          <div className="app-logo">
            {CROP_ICONS[crop.slug] ?? "🌿"} {crop.nameTh}
          </div>
          <div className="app-tagline">อายุต้นไม้ของคุณ</div>
        </div>

        <div className="screen-body">
          <div className="age-grid">
            {AGE_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                className="btn-age"
                onClick={() => handleAgeSubmit(opt.value)}
              >
                <div className="age-label">{opt.label}</div>
                <div className="age-sub">{opt.sub}</div>
              </button>
            ))}
          </div>

          <div className="spacer" />

          <button
            className="btn btn-outline btn-sm"
            onClick={() => setStep("crop-pick")}
          >
            ← เลือกพืชใหม่
          </button>
        </div>
      </div>
    );
  }

  return null;
}
