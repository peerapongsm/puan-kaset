# Data Methodology — Fertilizer & Calendar Data

**Validation status: PENDING (expert validation required before public release)**

All numbers were sourced from live Thai government and agricultural extension pages fetched during research. No values were fabricated or estimated without citation. Soil-level band mapping and any derived values are documented per crop.

---

## Field Crops

### N-P-K Schema (field crops)

- **`n`**: Single N range (kg N/rai) at typical/medium soil organic-matter condition.
- **`byP`**: P₂O₅ (kg/rai) split by soil available-P level: `low` = < 10 mg/kg, `medium` = 10–20 mg/kg, `high` = > 20 mg/kg.
- **`byK`**: K₂O (kg/rai) split by soil exchangeable-K level: `low` = < 40 mg/kg, `medium` = 40–80 mg/kg, `high` = > 80 mg/kg.

These bands follow the กรมวิชาการเกษตร / กรมพัฒนาที่ดิน standard soil-test categories used in the gofertilizerplus.com published tables.

---

### 1. Maize (ข้าวโพดเลี้ยงสัตว์)

**Source:** กรมวิชาการเกษตร / กรมพัฒนาที่ดิน, published via กรมวิชาการเกษตร fertilizer recommendation system  
**URL fetched:** `https://www.gofertilizerplus.com/%E0%B8%9B%E0%B8%B8%E0%B9%8B%E0%B8%A2%E0%B8%9E%E0%B8%B7%E0%B8%8A%E0%B9%84%E0%B8%A3%E0%B9%8809/`

| Parameter | Value | Notes |
|-----------|-------|-------|
| targetYieldKgPerRai | 1,000 | Standard dry-season irrigated yield target from table |
| n | [10, 15] | Medium OM soil; table shows 20 kg (low OM), 10–15 kg (medium OM), 5–10 kg (high OM) — medium used as representative |
| byP.low | [10, 10] | Soil P < 10 mg/kg |
| byP.medium | [5, 10] | Soil P 10–20 mg/kg |
| byP.high | [0, 5] | Soil P > 20 mg/kg |
| byK.low | [10, 10] | Soil K < 40 mg/kg |
| byK.medium | [5, 10] | Soil K 40–80 mg/kg |
| byK.high | [0, 5] | Soil K > 80 mg/kg |

**Validation status: PENDING**

---

### 2. Cassava (มันสำปะหลัง)

**Source:** กรมวิชาการเกษตร fertilizer recommendation system  
**URL fetched:** `https://www.gofertilizerplus.com/%E0%B8%9B%E0%B8%B8%E0%B9%8B%E0%B8%A2%E0%B8%9E%E0%B8%B7%E0%B8%8A%E0%B9%84%E0%B8%A3%E0%B9%8825/`

| Parameter | Value | Notes |
|-----------|-------|-------|
| targetYieldKgPerRai | 3,500 | Table target yield (fresh root) |
| n | [8, 16] | Range across soil texture: sandy soil 16, loamy 12, clay 8 kg N/rai |
| byP.low | [8, 8] | Sandy soil texture → low P availability |
| byP.medium | [4, 4] | Loamy soil texture → medium P |
| byP.high | [4, 4] | Clay soil → high P retention (recommendation stays at 4) |
| byK.low | [16, 16] | Sandy soil → low K |
| byK.medium | [8, 8] | Loamy soil → medium K |
| byK.high | [8, 8] | Clay soil → high K retention |

**Soil-level mapping note:** The gofertilizerplus source groups N/P/K by soil texture (sandy/loamy/clay) rather than separate soil-P and soil-K test levels. Mapping used: sandy → `low`, loamy → `medium`, clay → `high`. This is an approximation; exact split by soil-test P and K would require the original DOA soil-test tables.

**Validation status: PENDING**

---

### 3. Sugarcane (อ้อย)

**Source:** กรมวิชาการเกษตร fertilizer recommendation system  
**URLs fetched:**  
- `https://www.gofertilizerplus.com/%E0%B8%9B%E0%B8%B8%E0%B9%8B%E0%B8%A2%E0%B8%9E%E0%B8%B7%E0%B8%8A%E0%B9%84%E0%B8%A3%E0%B9%8838/` (planted cane)  
- `https://www.gofertilizerplus.com/%E0%B8%9B%E0%B8%B8%E0%B9%8B%E0%B8%A2%E0%B8%9E%E0%B8%B7%E0%B8%8A%E0%B9%84%E0%B8%A3%E0%B9%8839/` (ratoon cane)

| Parameter | Value | Notes |
|-----------|-------|-------|
| targetYieldKgPerRai | 12,000 | Standard planted-cane target |
| n | [12, 18] | 12 kg/rai planted cane; 18 kg/rai ratoon cane |
| byP.low | [6, 6] | Soil P < 10 mg/kg |
| byP.medium | [6, 6] | Soil P 10–20 mg/kg (same recommendation) |
| byP.high | [3, 6] | Soil P > 20 mg/kg |
| byK.low | [12, 12] | Soil K < 40 mg/kg |
| byK.medium | [9, 9] | Soil K 40–80 mg/kg |
| byK.high | [6, 6] | Soil K > 80 mg/kg |

**Soil-level mapping note:** Same texture→band mapping as cassava. Low P recommendation is identical for low and medium soil-P levels (6 kg); this matches the table exactly.

**Validation status: PENDING**

---

## Fruit Crops

### Age-band definitions

| Band | Age range |
|------|-----------|
| `young` | 1–3 years (not yet bearing) |
| `mid` | 4–7 years (beginning to bear) |
| `bearing` | > 7 years (full bearing) |

---

### 4. Mango (มะม่วง)

**Source:** กรมวิชาการเกษตร / กรมส่งเสริมการเกษตร  
**URL fetched:** `https://www.rakbankerd.com/agriculture/print.php?id=3289&s=tblplant`

| Stage | Formula | young (kg/tree) | mid (kg/tree) | bearing (kg/tree) |
|-------|---------|-----------------|---------------|-------------------|
| บำรุงต้น (หลังเก็บเกี่ยว) | 15-15-15 | [1, 2] | [1, 2] | [1, 2] |
| เร่งตาดอก | 12-24-12 | [0, 0] | [2, 4] | [4, 6] |
| บำรุงผล | 13-13-21 | [0, 0] | [1, 2] | [1, 2] |

**Validation status: PENDING**

---

### 5. Mangosteen (มังคุด)

**Sources:**  
- `https://www.rakbankerd.com/agriculture/print.php?id=9086&s=tblplant`  
- `https://www.doa.go.th/hort/?page_id=52744`

| Stage | Formula | young (kg/tree) | mid (kg/tree) | bearing (kg/tree) |
|-------|---------|-----------------|---------------|-------------------|
| บำรุงต้น | 15-15-15 | [0.5, 0.5] | [1, 2] | [2, 3] |
| เร่งตาดอก | 8-24-24 | [0, 0] | [0, 0] | [2, 3] |
| บำรุงผล | 13-13-21 | [0, 0] | [0, 0] | [1, 2] |

**Derivation note:** DOA hort page states rate = trunk/canopy diameter (m). Young tree young/mid values (0.5 and 1–2 kg) are inferred from canopy size typical for those ages; bearing amounts (2–3 kg) are explicitly stated. Young/mid trees rarely flower, hence [0,0] for flower/fruit stages.

**Validation status: PENDING**

---

### 6. Rambutan (เงาะ)

**Sources:**  
- `https://www.doa.go.th/hort/?page_id=52340`  
- `https://www.doa.go.th/hort/?page_id=52334`

| Stage | Formula | young (kg/tree) | mid (kg/tree) | bearing (kg/tree) |
|-------|---------|-----------------|---------------|-------------------|
| บำรุงต้น | 15-15-15 | [1, 1.5] | [1, 2] | [2, 3] |
| เร่งตาดอก | 8-24-24 | [0, 0] | [1, 2] | [2, 3] |
| บำรุงผล | 15-15-15 | [0, 0] | [1, 2] | [1, 2] |

**Validation status: PENDING**

---

### 7. Pomelo (ส้มโอ)

**Source:** ห้องสมุดเกษตรไทย มหาวิทยาลัยเกษตรศาสตร์ (กรมส่งเสริมการเกษตร data)  
**URL fetched:** `https://thaifarmer.lib.ku.ac.th/news/5f714116a9aa136333e5da4c`

| Stage | Formula | young (kg/tree) | mid (kg/tree) | bearing (kg/tree) |
|-------|---------|-----------------|---------------|-------------------|
| บำรุงต้น/เร่งดอก | 16-16-16 | [0, 0] | [1.5, 3] | [3, 3] |
| บำรุงผล | 16-16-16 | [0, 0] | [1.5, 1.5] | [1.5, 1.5] |
| ก่อนเก็บเกี่ยว | 13-13-24 | [0, 0] | [1, 1.5] | [1.5, 1.5] |

**Validation status: PENDING**

---

## Crops Not Sourced

### Longan (ลำไย)

**Status: COULD NOT SOURCE**

Multiple sources were consulted:
- DOA hort longan pages returned binary/PDF content not readable by web fetch tool.
- General search results cited 100 g for flowering stage and 300–500 g post-pruning — values that conflict significantly with patterns seen in other fruit crop data (durian, mango, rambutan all use 1–6 kg/tree for bearing trees).
- No directly fetched HTML page provided a consistent by-age table with amounts that could be verified against source text.

**Decision:** Omitted from data files rather than risk publishing unverifiable values. Longan data should be sourced from the กรมวิชาการเกษตร official fruit-crop fertilizer publication (document code Nan-region DOA hort PDF) by a human reviewer with access to the original Thai-language tables.

---

## General Notes

1. Calendar data (month/activities/pests) is based on standard Thai agricultural extension planting calendars per region (กรมส่งเสริมการเกษตร ปฏิทินการผลิตพืช). Pest entries represent the most commonly reported pests for each growth stage; they are not exhaustive.
2. All monetary and yield targets are expressed in kg/rai as is standard in Thai DOA recommendations.
3. `[0, 0]` entries indicate no fertilizer applied for that age band at that stage (e.g., pre-bearing trees do not receive flowering/fruiting formulas).
4. **Expert validation is required before this data is used for farmer advisory.** Wrong fertilizer rates cause yield loss and environmental harm. All figures here are sourced transcriptions and must be cross-checked by an agronomist or extension officer against the original DOA publications.
