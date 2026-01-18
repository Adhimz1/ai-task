# 🚀 Quick Start Guide - AI Task Planner

## Untuk Dosen/Penguji

Aplikasi **AI Task Planner** sudah berjalan dan siap untuk diakses!

### 📍 Akses Aplikasi

**Aplikasi sedang berjalan di:**
- Local: `http://localhost:3000`
- Network: `http://192.168.1.7:3000`

### 🔗 Untuk Akses Publik (Ngrok)

Ikuti langkah berikut untuk mendapatkan link publik:

1. **Buka terminal/command prompt baru** (jangan tutup yang menjalankan npm)

2. **Jalankan ngrok:**
   \`\`\`bash
   ngrok http 3000
   \`\`\`

3. **Copy link Forwarding** yang muncul (contoh: `https://abc123.ngrok-free.app`)

4. **Bagikan link tersebut** untuk akses dari mana saja

> **Catatan**: Link ngrok akan berubah setiap kali restart. Pastikan terminal tetap terbuka agar link tetap aktif.

## 📋 Ringkasan Proyek

### Tema
**AI Task Planner** - Aplikasi pengelola tugas dengan saran AI yang cerdas

### Aktor (3)
1. **User** - Membuat dan mengelola tugas
2. **AI Assistant** - Memberikan saran otomatis
3. **Admin** - Memantau statistik sistem

### Teknologi
- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- PlantUML untuk diagram

## 📐 Diagram PlantUML

Semua diagram tersedia di folder: `diagrams/`

### Cara Melihat Diagram:

1. **Online Editor:**
   - Buka: http://www.plantuml.com/plantuml/uml/
   - Copy isi file `.puml` dari folder `diagrams/`
   - Paste di editor
   - Diagram akan otomatis ter-generate

2. **File yang Tersedia:**
   - `usecase.puml` - Use Case Diagram
   - `activity.puml` - Activity Diagram
   - `sequence.puml` - Sequence Diagram
   - `class.puml` - Class Diagram

## ✨ Fitur yang Bisa Dicoba

### 1. Buat Tugas dengan AI
- Ketik judul tugas (contoh: "Belajar Next.js")
- Klik "Minta Saran AI"
- Tunggu ~1.5 detik
- Saran AI akan muncul otomatis
- Klik "Simpan Tugas"

### 2. Kelola Tugas
- Klik checkbox untuk tandai selesai
- Klik ikon sampah untuk hapus
- Scroll untuk lihat semua tugas

### 3. Lihat Statistik (Fitur Admin)
- Klik tombol "Statistik"
- Lihat total tugas dan tugas selesai
- Klik lagi untuk sembunyikan

### 4. Test AI dengan Berbagai Kata Kunci
- "Belajar" → Saran belajar dengan time management
- "Olahraga" → Saran workout routine
- "Coding" → Saran development workflow
- "Meeting" → Saran persiapan meeting
- Kata lain → Saran umum task planning

## 📸 Screenshot yang Tersedia

Lihat folder artifacts untuk screenshot:
1. Initial state (aplikasi kosong)
2. AI suggestion (saran untuk "Belajar Next.js")
3. Task list (tugas tersimpan)
4. Final overview (dengan statistik)

## 📁 Struktur File Penting

\`\`\`
ai-task-planner/
├── app/
│   ├── page.tsx              ← Kode utama aplikasi
│   ├── layout.tsx            ← Layout dan metadata
│   └── globals.css           ← Styling dan animasi
├── diagrams/
│   ├── usecase.puml          ← Diagram Use Case
│   ├── activity.puml         ← Diagram Activity
│   ├── sequence.puml         ← Diagram Sequence
│   ├── class.puml            ← Diagram Class
│   └── README.md             ← Penjelasan diagram
├── README.md                 ← Dokumentasi lengkap
├── INSTALLATION.md           ← Panduan instalasi
├── DEPLOYMENT.md             ← Panduan deployment ngrok
└── package.json              ← Dependencies
\`\`\`

## 🎯 Poin Penting untuk Penilaian

### ✅ Tema & Aktor
- [x] Tema jelas: AI Task Planner
- [x] 3 Aktor: User, AI Assistant, Admin
- [x] Setiap aktor punya fungsi berbeda

### ✅ Diagram PlantUML (4)
- [x] Use Case Diagram - Interaksi aktor
- [x] Activity Diagram - Alur proses
- [x] Sequence Diagram - Komunikasi komponen
- [x] Class Diagram - Struktur objek

### ✅ Implementasi Program
- [x] Next.js dengan TypeScript
- [x] UI modern dan responsive
- [x] Fitur AI suggestion berfungsi
- [x] Task management lengkap
- [x] Statistik untuk Admin

### ✅ Deployment
- [x] Aplikasi berjalan di localhost
- [x] Siap deploy dengan ngrok
- [x] Panduan deployment tersedia

## 🔍 Cara Verifikasi

### Test Checklist:
1. [ ] Buka aplikasi → UI muncul dengan baik
2. [ ] Buat tugas → Input berfungsi
3. [ ] Klik "Minta Saran AI" → Saran muncul
4. [ ] Simpan tugas → Muncul di daftar
5. [ ] Tandai selesai → Checkbox berfungsi
6. [ ] Hapus tugas → Tugas terhapus
7. [ ] Klik statistik → Angka benar
8. [ ] Lihat diagram → Semua diagram ada

## 📞 Informasi Tambahan

### Jika Ada Masalah

**Aplikasi tidak muncul?**
- Cek apakah `npm run dev` masih berjalan
- Refresh browser
- Cek console untuk error

**Ngrok tidak jalan?**
- Lihat panduan di `DEPLOYMENT.md`
- Pastikan port 3000 tidak digunakan aplikasi lain

**Diagram tidak bisa dibuka?**
- Gunakan PlantUML Online Editor
- Copy-paste isi file `.puml`

### Dokumentasi Lengkap

Untuk detail lebih lanjut, lihat:
- `README.md` - Overview lengkap
- `INSTALLATION.md` - Panduan instalasi
- `DEPLOYMENT.md` - Panduan deployment
- `diagrams/README.md` - Penjelasan diagram

## 🎓 Untuk Laporan

### Yang Perlu Disertakan:

1. **Link Deployment**
   - Link ngrok (contoh: `https://xxx.ngrok-free.app`)

2. **Screenshot (Minimal 3)**
   - Kode di editor (VS Code)
   - Aplikasi di browser
   - Diagram PlantUML

3. **Narasi Diagram**
   - Penjelasan Use Case
   - Penjelasan Activity
   - Penjelasan Sequence
   - Penjelasan Class

4. **Kode Program**
   - File `app/page.tsx` (kode utama)
   - Atau screenshot kode

### Template Narasi (Sudah Tersedia)

Lihat file `diagrams/README.md` untuk narasi yang sudah disiapkan:
- Use Case: Interaksi Budi dengan sistem
- Activity: Proses pembuatan tugas
- Sequence: Komunikasi antar komponen
- Class: Struktur tulang punggung aplikasi

---

## ✅ Status Proyek

**Semua komponen sudah selesai dan siap dikumpulkan!**

- ✅ Aplikasi Next.js berjalan
- ✅ 4 Diagram PlantUML lengkap
- ✅ Dokumentasi lengkap
- ✅ Screenshot tersedia
- ✅ Siap deploy dengan ngrok

**Tinggal jalankan ngrok dan copy link untuk laporan!**

---

**Dibuat dengan ❤️ menggunakan Next.js dan AI**
