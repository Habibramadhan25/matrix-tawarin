# IDEA MATRIX — Feasibility × Impact Dashboard (Neo-Brutalism UI)

Aplikasi web interaktif untuk mengelola, menghitung, memvisualisasikan, dan menentukan prioritas ide pengembangan aplikasi berdasarkan matriks **Feasibility × Impact** dengan desain murni **Neo-Brutalism UI**.

---

## 🎨 Design System — Neo-Brutalism
- **Borders:** Border hitam tebal `3px solid #171717`.
- **Shadows:** Hard drop shadow (`4px 4px 0px #171717` & `6px 6px 0px #171717`), tanpa soft/blur shadow maupun glassmorphism.
- **Button Pressed Effect:** Efek klik nyata (`translate(2px, 2px)` dan shadow mengecil).
- **Palet Warna Asli:**
  - Background: `#F4F0E8`
  - Primary (Quick Wins): `#B8F04A` (Lime)
  - Secondary (Major Projects): `#A5C7FF` (Blue)
  - Accent: `#FF8A65` (Orange)
  - Highlight (Fill-Ins): `#FFE36E` (Yellow)
  - Danger (Tunda / Hindari): `#FF6B6B` (Red)
  - Text & Border: `#171717`
  - Card: `#FFFFFF`
- **Typography:** Space Grotesk & Plus Jakarta Sans.

---

## 🚀 Fitur Utama

1. **Dashboard Statistik 4 Kuadran:**
   - ⚡ **QUICK WINS** (Feasibility 4–5 × Impact 4–5) — Warna Lime (`#B8F04A`)
   - 🎯 **MAJOR PROJECTS** (Feasibility 1–3 × Impact 4–5) — Warna Blue (`#A5C7FF`)
   - ☕ **FILL-INS** (Feasibility 4–5 × Impact 1–3) — Warna Yellow (`#FFE36E`)
   - ✕ **TUNDA / HINDARI** (Feasibility 1–3 × Impact 1–3) — Warna Red (`#FF6B6B`)
   - Setiap kartu menampilkan jumlah ide, persentase total, dan dapat diklik untuk memfilter daftar ide.

2. **Visualisasi Matriks Interaktif (SVG 2D):**
   - Sumbu X: **FEASIBILITY** (1 = Sangat Sulit s/d 5 = Sangat Mudah)
   - Sumbu Y: **IMPACT** (1 = Minimal s/d 5 = Sangat Tinggi)
   - Garis pembatas kuadran tegas pada ambang batas 3.5.
   - Titik bernomor (#1–#10+) dengan penanganan tumpang tindih (radial cluster offset) sehingga titik yang memiliki koordinat sama (seperti ide #1, #2, #3 pada koordinat 5,5) tetap terlihat jelas dan mudah diklik.
   - Klik titik untuk menyorot dan melihat detail ide pada panel samping.

3. **10 Data Ide Asli (SCAMPER Framework):**
   - Mempertahankan 100% nama asli, skor, dan klasifikasi data awal.
   - Ranking otomatis: Diurutkan berdasarkan skor tertinggi (jika skor sama, urutan asli dipertahankan).

4. **CRUD Management Lengkap:**
   - Tambah Ide baru dengan slider rentang 1–5.
   - Edit nama ide dan skor Feasibility/Impact dengan live preview kalkulasi kuadran.
   - Hapus ide dengan modal konfirmasi.
   - Inspeksi detail ide dan rekomendasi strategis.

5. **Export CSV:**
   - File CSV UTF-8 dengan BOM (kompatibel langsung dengan Microsoft Excel & Google Sheets tanpa masalah encoding karakter).
   - Kolom: `Nomor`, `Nama Ide`, `Feasibility`, `Impact`, `Total Skor`, `Kuadran`.

6. **Penyimpanan LocalStorage:**
   - Sinkronisasi otomatis ke browser LocalStorage.
   - Tombol **Reset Data** dengan dialog konfirmasi untuk memulihkan 10 data asli kapan saja.

---

## 🛠️ Cara Menjalankan

Aplikasi berjalan di server lokal:
👉 `http://127.0.0.1:5173/`

```bash
# Development
npm run dev

# Build Production
npm run build
```
