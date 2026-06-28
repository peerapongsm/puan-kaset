# เพื่อนเกษตร (Puan Kaset)

แอปเดสก์ท็อป **ออฟไลน์** สำหรับเกษตรกรไทย — คำนวณปุ๋ยตามค่าวิเคราะห์ดิน และดูปฏิทินเพาะปลูก/ศัตรูพืช ใช้ฟรี ไม่ต้องต่อเน็ต ไม่ต้องล็อกอิน

> An offline desktop companion for Thai smallholder farmers: site-specific fertilizer guidance + a planting/pest calendar. Free, fully offline, no account, no data collection.

## ฟีเจอร์

- **🌱 คำนวณปุ๋ย** — เลือกพืช แล้วกรอกระดับธาตุอาหารในดิน (ต่ำ/ปานกลาง/สูง) จากชุดตรวจดิน → ได้สูตรและปริมาณปุ๋ยต่อไร่ (พืชไร่) หรือแผนการใส่ปุ๋ยตามอายุต้นแต่ละระยะ (ไม้ผล)
- **📅 ปฏิทินเพาะปลูก** — ช่วงปลูก/เก็บเกี่ยว และการเฝ้าระวังศัตรูพืชรายเดือนตามภูมิภาค

พืชที่รองรับ: ข้าว · ข้าวโพดเลี้ยงสัตว์ · มันสำปะหลัง · อ้อย · ทุเรียน · มังคุด · เงาะ · มะม่วง · ส้มโอ
(ลำไยจะเพิ่มเมื่อมีข้อมูลอ้างอิงที่ตรวจสอบแล้ว)

## ⚠️ ข้อควรทราบ

คำแนะนำเป็นค่าเบื้องต้นตามเอกสารเผยแพร่ของหน่วยงานราชการ (กรมการข้าว / กรมวิชาการเกษตร ฯลฯ) **ควรตรวจสอบกับหมอดินอาสาหรือเกษตรอำเภอก่อนใช้จริง** ข้อมูลตัวเลขอยู่ระหว่างรอการตรวจสอบโดยผู้เชี่ยวชาญ (ดู `docs/METHODOLOGY.md`)

## ดาวน์โหลด

ไฟล์ติดตั้ง Windows (`.msi` / `.exe`) อยู่ที่หน้า [Releases](../../releases) — ดาวน์โหลด ติดตั้ง แล้วใช้ได้ทันทีแบบออฟไลน์

## ความเป็นส่วนตัว

ทำงานบนเครื่องทั้งหมด ไม่มีการส่งข้อมูลออก ไม่เก็บข้อมูลส่วนบุคคล (เก็บแค่ภูมิภาคที่เลือกไว้บนเครื่อง)

## พัฒนา (Development)

```bash
npm install
npm run dev          # web preview (Vite) at localhost:1420
npm test             # unit tests (Vitest)
npm run tauri dev    # desktop dev (needs Rust toolchain)
npm run tauri build  # build the Windows binary
```

**Stack:** Tauri v2 (Rust shell + WebView2) · React + Vite + TypeScript · Vitest. Fully offline, no runtime network calls. Crops are data-driven JSON in `src/data/crops/` — add a crop by dropping a validated file, no code change.
