import type { Crop } from "../lib/types";
import type { FruitDose } from "../lib/fertilizer/fruit";
import { DISCLAIMER_TEXT } from "./Disclaimer";
import { fmtRange } from "./format";

function isZeroRange(r: readonly [number, number]): boolean {
  return r[0] === 0 && r[1] === 0;
}

interface Props {
  crop: Crop;
  doses: FruitDose[];
  onBack: () => void;
}

export function ResultFruit({ crop, doses, onBack }: Props) {
  /* Skip stages that are not applicable for this age ([0,0] range) */
  const applicable = doses.filter((d) => !isZeroRange(d.kgPerTreeRange));

  return (
    <div className="screen">
      <div className="screen-header">
        <div className="app-logo">{crop.nameTh}</div>
        <div className="app-tagline">คำแนะนำปุ๋ย (ต่อต้น)</div>
      </div>

      <div className="screen-body">
        {applicable.length === 0 ? (
          <div className="cal-empty">
            ต้นอายุนี้ยังไม่ต้องใส่ปุ๋ยตามสูตรนี้
            <br />
            ดูแลบำรุงต้นทั่วไปก่อน
          </div>
        ) : (
          <div className="stage-list">
            {applicable.map((dose, i) => (
              <div key={i} className="stage-card">
                <div className="stage-header">
                  <div className="stage-name">{dose.stage}</div>
                  <div className="stage-formula">{dose.formula}</div>
                </div>
                <div className="stage-amount">
                  {fmtRange(dose.kgPerTreeRange)} กก./ต้น
                </div>
                <div className="stage-when">🕐 {dose.whenNote}</div>
              </div>
            ))}
          </div>
        )}

        {/* Source attribution */}
        <div className="source-line">
          📚 แหล่งข้อมูล: {crop.source}
        </div>

        {/* Permanent disclaimer */}
        <div className="disclaimer-box">
          <div className="disclaimer-title">⚠️ ข้อควรทราบ</div>
          <div>{DISCLAIMER_TEXT}</div>
        </div>

        <div className="spacer" />

        <button className="btn btn-outline" onClick={onBack}>
          ← กลับหน้าหลัก
        </button>
      </div>
    </div>
  );
}
