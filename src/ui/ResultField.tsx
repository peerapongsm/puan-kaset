import type { Crop } from "../lib/types";
import type { FieldResult } from "../lib/fertilizer/field";
import { DISCLAIMER_TEXT } from "./Disclaimer";

/** Render a [number, number] range as "a–b" or just "a" when both ends are equal. */
function fmtRange(r: readonly [number, number], dp = 1): string {
  const a = parseFloat(r[0].toFixed(dp));
  const b = parseFloat(r[1].toFixed(dp));
  return a === b ? String(a) : `${a}–${b}`;
}

interface Props {
  crop: Crop;
  result: FieldResult;
  onBack: () => void;
}

export function ResultField({ crop, result, onBack }: Props) {
  return (
    <div className="screen">
      <div className="screen-header">
        <div className="app-logo">{crop.nameTh}</div>
        <div className="app-tagline">คำแนะนำปุ๋ย (ต่อไร่)</div>
      </div>

      <div className="screen-body">
        {/* Target nutrient ranges */}
        <div>
          <div className="section-label">ธาตุอาหารเป้าหมาย (กก./ไร่)</div>
          <div className="nutrient-grid">
            <div className="nutrient-card nutrient-n">
              <div className="nutrient-symbol">N</div>
              <div className="nutrient-value">
                {fmtRange(result.targetN)}
              </div>
              <div className="nutrient-name">ไนโตรเจน</div>
            </div>
            <div className="nutrient-card nutrient-p">
              <div className="nutrient-symbol">P₂O₅</div>
              <div className="nutrient-value">
                {fmtRange(result.targetP2O5)}
              </div>
              <div className="nutrient-name">ฟอสฟอรัส</div>
            </div>
            <div className="nutrient-card nutrient-k">
              <div className="nutrient-symbol">K₂O</div>
              <div className="nutrient-value">
                {fmtRange(result.targetK2O)}
              </div>
              <div className="nutrient-name">โพแทสเซียม</div>
            </div>
          </div>
        </div>

        {/* Fertilizer bags */}
        <div>
          <div className="section-label">ปุ๋ยที่แนะนำ (กก./ไร่)</div>
          <div className="bag-list">
            {result.bags.map((bag) => (
              <div key={bag.material} className="bag-row">
                <div className="bag-material">{bag.material}</div>
                <div className="bag-amount">
                  {fmtRange(bag.kgPerRaiRange)} กก.
                </div>
              </div>
            ))}
          </div>
        </div>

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
