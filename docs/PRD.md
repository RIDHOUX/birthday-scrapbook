# Product Requirements Document (PRD) — Website Birthday Scrapbook Template

## 1. Ringkasan Produk & Tujuan
Template web ucapan ulang tahun interaktif statis siap jual (paket jasa Rp99.000–Rp200.000/order) bergaya **Korean Gingham Scrapbook** full-screen (`100vw x 100vh`) dengan 3 varian tema warna. Dirancang agar terasa meriah, interaktif, dan menarik untuk di-screen-record ke Instagram/TikTok Story.

---

## 2. Stack & Struktur File
- **Stack:** HTML5, Tailwind CSS (CDN), Vanilla JavaScript (tanpa bundler/backend/database).
- **Hosting:** Vercel (`project-ultah-scrapbook`).
- **Struktur File:**
  - `index.html` — Struktur 8 layar full-screen, stiker *die-cut* di tepi layar, lightbox modal, kamera instant SVG, kue doodle, dan Boarding Pass 2-kolom.
  - `config.js` — Pusat konfigurasi klien: `theme` (`"sky"` | `"butter"` | `"berry"`), `preset` (`"romantic"` | `"family"`), `recipientName`, `senderName`, `specialDate`, `audioUrl`, `audioStartSeconds`, `photos` (6 URL/path foto), dan `presets`.
  - `css/style.css` — 3 tema gingham via CSS variables, tepian kertas sobek (*torn paper*), *washi tape*, *postage stamp*, *photo corner mounts*, dan perforasi tiket.
  - `js/audio.js` — Pemutar audio lokal (`audioUrl` + `audioStartSeconds` = `60` detik / menit 01:00 dengan loop ulang dari menit 01:00) + fallback melodi Web Audio API.
  - `js/effects.js` — Canvas FX: confetti, *touch sparkles*, dan *floating love hearts burst* (`burstHearts`).
  - `js/app.js` — Kontroler alur 8 layar, pengubah tema demo, swap foto OS Window, lightbox zoom kolase, kue lilin, dan Boarding Pass.
  - `assets/audio/` — Menyimpan file lagu klien (saat ini `dia & INDAHKUS - MALU MALU (Official Music Video).m4a`).

---

## 3. Alur 8 Layar Interaktif
1. **Layar 1 — Postcard Invitation:** Kartu pos berbingkai *washi tape* & perangko bergerigi (`17 AUG`) + tombol `"OPEN POSTCARD"` (memulai musik di menit `01:00`).
2. **Layar 2 — Surprise Check:** `"ARE YOU READY FOR A SURPRISE?"` + bunga doodle + tombol `"YES, SHOW ME!"` (memicu confetti & fanfare).
3. **Layar 3 — Retro OS Window (`MEMORY.EXE`) & Interactive 3-Photo Strip:** Mengetuk salah satu dari 3 foto di strip langsung mengganti foto utama di dalam jendela OS.
4. **Layar 4 — Instant Camera, Big Polaroid Strip & Letter (`FOR YOU`):** Kamera instan SVG besar dengan strip 3 foto keluar dari slot bawah + surat dengan *paperclip* logam & *washi tape*.
5. **Layar 5 — Gingham Polaroid & Interactive Heart Burst:** Foto Polaroid besar dengan tombol hati (`♥`) di tengah bawah yang menyemburkan partikel hati saat diketuk + kutipan manis + doodle kelinci.
6. **Layar 6 — 6-Photo Collage Grid + Lightbox Zoom:** Kolase 3x2 yang dapat diketuk untuk memperbesar foto di modal Polaroid.
7. **Layar 7 — Scrapbook Doodle Cake:** Kue ulang tahun ilustrasi 2 tingkat dengan 3 lilin bergaris; ketuk semua lilin untuk menyalakan confetti & fanfare.
8. **Layar 8 — Real-Life Birthday Boarding Pass:** Tiket pesawat 2 bagian (Main Pass + Tear-off Stub ber-perforasi & barcode) berisi nama penerima, pengirim, tanggal, seat `1A`, dan tombol `REPLAY MEMORIES`.
