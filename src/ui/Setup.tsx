import { useState } from "react";
import type { Region } from "../lib/types";
import { saveProfile, type Profile } from "../lib/profile";
import { loadCrops } from "../lib/crops";

interface RegionOption {
  value: Region;
  label: string;
  cls: string;
}

const REGIONS: RegionOption[] = [
  { value: "north",     label: "เหนือ",  cls: "btn-region-north"     },
  { value: "northeast", label: "อีสาน", cls: "btn-region-northeast" },
  { value: "central",   label: "กลาง",   cls: "btn-region-central"   },
  { value: "south",     label: "ใต้",    cls: "btn-region-south"     },
];

interface Props {
  profile: Profile | null;
  onDone: (p: Profile) => void;
}

export function Setup({ profile, onDone }: Props) {
  const crops = loadCrops();

  const [region, setRegion] = useState<Region | null>(profile?.region ?? null);
  const [interests, setInterests] = useState<string[]>(profile?.interests ?? []);

  function toggleCrop(slug: string) {
    setInterests((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug],
    );
  }

  function handleSave() {
    if (!region) return;
    const p: Profile = {
      region,
      interests,
      disclaimerAckAt: profile?.disclaimerAckAt ?? null,
    };
    saveProfile(p);
    onDone(p);
  }

  const isReturning = profile?.disclaimerAckAt != null;

  return (
    <div className="screen">
      <div className="screen-header">
        <div className="app-logo">เพื่อนเกษตร</div>
        <div className="app-tagline">
          {isReturning ? "แก้ไขข้อมูล" : "ตั้งค่าเริ่มต้น"}
        </div>
      </div>

      <div className="screen-body">
        {/* Region selection */}
        <div>
          <div className="section-label">เลือกภูมิภาคของคุณ</div>
          <div className="region-grid">
            {REGIONS.map((opt) => (
              <button
                key={opt.value}
                className={[
                  "btn-region",
                  opt.cls,
                  region === opt.value ? "selected" : "",
                ].join(" ")}
                onClick={() => setRegion(opt.value)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Crop interests */}
        <div>
          <div className="section-label">พืชที่สนใจ (ไม่บังคับ)</div>
          <div className="crop-grid">
            {crops.map((crop) => {
              const checked = interests.includes(crop.slug);
              return (
                <label
                  key={crop.slug}
                  className={["crop-check", checked ? "checked" : ""].join(" ")}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleCrop(crop.slug)}
                  />
                  {crop.nameTh}
                </label>
              );
            })}
          </div>
        </div>

        <div className="spacer" />

        <button className="btn" onClick={handleSave} disabled={!region}>
          {isReturning ? "บันทึก" : "ถัดไป →"}
        </button>
      </div>
    </div>
  );
}
