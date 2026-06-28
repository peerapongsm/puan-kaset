import { useState } from "react";
import { loadCrops } from "../lib/crops";
import { getCalendar } from "../lib/calendar";
import { loadProfile } from "../lib/profile";
import type { Crop, CalendarMonth } from "../lib/types";

type CStep = "crop-pick" | "calendar";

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

const THAI_MONTHS = [
  "ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.",
  "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค.",
];

interface Props {
  onBack: () => void;
}

export function Calendar({ onBack }: Props) {
  const crops = loadCrops();
  const [step, setStep]   = useState<CStep>("crop-pick");
  const [crop, setCrop]   = useState<Crop | null>(null);
  const [months, setMonths] = useState<CalendarMonth[]>([]);

  function handleCropPick(c: Crop) {
    const profile = loadProfile();
    const region  = profile?.region ?? "central";
    const cal     = getCalendar(c, region);
    setCrop(c);
    setMonths(cal);
    setStep("calendar");
  }

  /* ── Step 1: Crop picker ── */
  if (step === "crop-pick") {
    return (
      <div className="screen">
        <div className="screen-header">
          <div className="app-logo">📅 ปฏิทินเพาะปลูก</div>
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
                <span className="btn-crop-icon">{CROP_ICONS[c.slug] ?? "🌿"}</span>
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

  /* ── Step 2: 12-month calendar view ── */
  if (step === "calendar" && crop) {
    const monthMap  = new Map(months.map((m) => [m.month, m]));
    const hasData   = months.length > 0;

    return (
      <div className="screen">
        <div className="screen-header">
          <div className="app-logo">
            {CROP_ICONS[crop.slug] ?? "🌿"} {crop.nameTh}
          </div>
          <div className="app-tagline">ปฏิทินการเพาะปลูก</div>
        </div>

        <div className="screen-body">
          {!hasData ? (
            <div className="cal-empty">
              ยังไม่มีข้อมูลปฏิทินสำหรับภาคนี้
            </div>
          ) : (
            <div className="cal-list">
              {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => {
                const entry = monthMap.get(m);
                return (
                  <div
                    key={m}
                    className={`cal-month ${entry ? "cal-month--active" : "cal-month--empty"}`}
                  >
                    <div className="cal-month-name">{THAI_MONTHS[m - 1]}</div>

                    {entry ? (
                      <div className="cal-month-body">
                        {entry.activities.length > 0 && (
                          <ul className="cal-activities">
                            {entry.activities.map((a, idx) => (
                              <li key={idx}>{a}</li>
                            ))}
                          </ul>
                        )}
                        {entry.pests.length > 0 && (
                          <div className="cal-pests">
                            {entry.pests.map((p, idx) => (
                              <span key={idx} className="cal-pest-chip">⚠ {p}</span>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="cal-month-dash">—</div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          <div className="source-line mt-md">
            📚 ที่มา: ปฏิทินการผลิตพืชโดยประมาณ — ตรวจสอบช่วงเวลากับเกษตรอำเภอในพื้นที่
          </div>

          <div className="spacer" />

          <button
            className="btn btn-outline btn-sm"
            onClick={() => setStep("crop-pick")}
          >
            ← เลือกพืชใหม่
          </button>

          <button className="btn btn-outline btn-sm mt-sm" onClick={onBack}>
            ← กลับหน้าหลัก
          </button>
        </div>
      </div>
    );
  }

  return null;
}
