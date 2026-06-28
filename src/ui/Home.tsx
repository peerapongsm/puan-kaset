import type { Profile } from "../lib/profile";
import { DISCLAIMER_TEXT } from "./Disclaimer";

type RegionKey = "north" | "northeast" | "central" | "south";

const REGION_LABELS: Record<RegionKey, string> = {
  north:     "ภาคเหนือ",
  northeast: "ภาคอีสาน",
  central:   "ภาคกลาง",
  south:     "ภาคใต้",
};

interface Props {
  profile: Profile;
  onSetup: () => void;
}

export function Home({ profile, onSetup }: Props) {
  const regionLabel = REGION_LABELS[profile.region as RegionKey] ?? profile.region;

  return (
    <div className="screen">
      <div className="screen-header">
        <div className="app-logo">เพื่อนเกษตร</div>
        <div className="app-tagline">{regionLabel}</div>
      </div>

      <div className="screen-body">
        {/* Main action buttons */}
        <div className="home-actions">
          <button
            className="btn-hero"
            onClick={() => {
              /* T9: fertilizer calculator */
            }}
          >
            <span className="hero-icon">🌱</span>
            <div className="hero-text">
              <div>คำนวณปุ๋ย</div>
              <div className="hero-sub">วิเคราะห์ปุ๋ยตามค่าดิน</div>
            </div>
          </button>

          <button
            className="btn-hero accent"
            onClick={() => {
              /* T10: planting calendar */
            }}
          >
            <span className="hero-icon">📅</span>
            <div className="hero-text">
              <div>ปฏิทินเพาะปลูก</div>
              <div className="hero-sub">วางแผนการเพาะปลูก</div>
            </div>
          </button>
        </div>

        <div className="spacer" />

        {/* Settings entry */}
        <button className="btn btn-outline btn-sm" onClick={onSetup}>
          ⚙ ตั้งค่า / เปลี่ยนภูมิภาค
        </button>

        {/* Permanent footer disclaimer */}
        <div className="disclaimer-footer">⚠ {DISCLAIMER_TEXT}</div>
      </div>
    </div>
  );
}
