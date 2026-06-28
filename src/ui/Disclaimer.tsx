import { ackDisclaimer, saveProfile, type Profile } from "../lib/profile";

export const DISCLAIMER_TEXT =
  "คำแนะนำเบื้องต้นตามค่าวิเคราะห์ดิน ควรตรวจสอบกับหมอดินอาสา/เกษตรอำเภอก่อนใช้จริง";

interface Props {
  profile: Profile;
  onAck: (p: Profile) => void;
}

export function Disclaimer({ profile, onAck }: Props) {
  function handleAck() {
    const updated = ackDisclaimer(profile);
    saveProfile(updated);
    onAck(updated);
  }

  return (
    <div className="screen">
      <div className="screen-header">
        <div className="app-logo">เพื่อนเกษตร</div>
        <div className="app-tagline">เพื่อนคู่ใจของเกษตรกรไทย</div>
      </div>

      <div className="screen-body">
        <div className="disclaimer-box">
          <div className="disclaimer-title">⚠️ ข้อควรทราบ</div>
          <div>{DISCLAIMER_TEXT}</div>
        </div>

        <div className="spacer" />

        <button className="btn" onClick={handleAck}>
          เข้าใจแล้ว ✓
        </button>
      </div>
    </div>
  );
}
