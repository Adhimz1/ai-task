# Panduan Deployment dengan Ngrok

## 📋 Prasyarat

Sebelum melakukan deployment dengan ngrok, pastikan:
- ✅ Aplikasi sudah berjalan di `http://localhost:3000`
- ✅ Terminal dengan `npm run dev` masih aktif
- ✅ Ngrok sudah terinstall

## 🔧 Instalasi Ngrok

### Opsi 1: Download Langsung

1. Kunjungi: https://ngrok.com/download
2. Download sesuai sistem operasi (Windows/Mac/Linux)
3. Extract file zip
4. Pindahkan `ngrok.exe` ke folder yang ada di PATH atau gunakan langsung

### Opsi 2: Install via NPM (Global)

\`\`\`bash
npm install -g ngrok
\`\`\`

### Opsi 3: Install via Chocolatey (Windows)

\`\`\`bash
choco install ngrok
\`\`\`

## 🚀 Langkah-Langkah Deployment

### 1. Pastikan Aplikasi Berjalan

Buka terminal pertama dan jalankan:

\`\`\`bash
cd c:\\Users\\ahmad\\Documents\\tugas\\ai-task-planner
npm run dev
\`\`\`

Tunggu hingga muncul:
\`\`\`
✓ Ready in 5.5s
- Local:        http://localhost:3000
\`\`\`

### 2. Buka Terminal Baru

**PENTING**: Jangan tutup terminal pertama!

Buka terminal/command prompt baru.

### 3. Jalankan Ngrok

Di terminal kedua, jalankan:

\`\`\`bash
ngrok http 3000
\`\`\`

### 4. Copy Link Forwarding

Anda akan melihat output seperti ini:

\`\`\`
ngrok                                                                    

Session Status                online
Account                       [Your Account] (Plan: Free)
Version                       3.x.x
Region                        United States (us)
Latency                       -
Web Interface                 http://127.0.0.1:4040
Forwarding                    https://abc123def456.ngrok-free.app -> http://localhost:3000

Connections                   ttl     opn     rt1     rt5     p50     p90
                              0       0       0.00    0.00    0.00    0.00
\`\`\`

**Copy link yang ada di bagian "Forwarding"**:
- Contoh: `https://abc123def456.ngrok-free.app`

### 5. Akses Link Publik

1. Buka link tersebut di browser
2. Anda mungkin melihat halaman warning dari ngrok (klik "Visit Site")
3. Aplikasi AI Task Planner akan terbuka!

### 6. Bagikan Link

Link tersebut dapat dibagikan ke siapa saja untuk:
- Demo aplikasi
- Testing dari device lain
- Presentasi/laporan tugas

## 📸 Screenshot untuk Laporan

Ambil screenshot berikut untuk laporan:

### Screenshot 1: Kode di Editor
- Buka VS Code
- Tampilkan file `app/page.tsx`
- Screenshot seluruh window

### Screenshot 2: Aplikasi di Browser
- Buka `http://localhost:3000`
- Buat beberapa tugas dengan AI suggestion
- Screenshot tampilan aplikasi

### Screenshot 3: Diagram PlantUML
- Buka http://www.plantuml.com/plantuml/uml/
- Copy isi file dari `diagrams/usecase.puml`
- Paste dan screenshot hasilnya
- Ulangi untuk diagram lainnya

### Screenshot 4: Ngrok Terminal
- Screenshot terminal yang menjalankan ngrok
- Pastikan link Forwarding terlihat jelas

## 🔗 Link untuk Laporan

Format link yang harus dicantumkan:

\`\`\`
Link Deployment Ngrok:
https://[your-unique-id].ngrok-free.app

Contoh:
https://abc123def456.ngrok-free.app
\`\`\`

## ⚠️ Catatan Penting

### Keterbatasan Ngrok Free

1. **Link Berubah**: Setiap kali restart ngrok, link akan berbeda
2. **Session Timeout**: Link akan expired jika ngrok ditutup
3. **Warning Page**: Pengunjung akan melihat warning page ngrok terlebih dahulu
4. **Bandwidth**: Terbatas untuk free tier

### Cara Menjaga Link Tetap Aktif

- **Jangan tutup terminal** yang menjalankan `npm run dev`
- **Jangan tutup terminal** yang menjalankan `ngrok`
- Komputer harus tetap menyala dan terhubung internet

### Jika Link Mati

Jika link ngrok sudah tidak bisa diakses:

1. Stop ngrok (Ctrl+C di terminal ngrok)
2. Jalankan ulang: `ngrok http 3000`
3. Copy link Forwarding yang baru
4. Update link di laporan jika diperlukan

## 🎯 Checklist Deployment

Sebelum submit laporan, pastikan:

- [ ] Aplikasi berjalan di localhost:3000
- [ ] Ngrok berjalan dan menampilkan link Forwarding
- [ ] Link ngrok bisa diakses dari browser
- [ ] Link ngrok bisa diakses dari device lain (HP/tablet)
- [ ] Screenshot sudah diambil semua
- [ ] Link ngrok sudah dicopy untuk laporan

## 🆘 Troubleshooting

### Ngrok Command Not Found

**Solusi**:
- Pastikan ngrok sudah terinstall
- Gunakan path lengkap: `C:\\path\\to\\ngrok.exe http 3000`
- Atau install via npm: `npm install -g ngrok`

### Port 3000 Already in Use

**Solusi**:
\`\`\`bash
# Gunakan port lain
npm run dev -- -p 3001
ngrok http 3001
\`\`\`

### Ngrok Warning Page

**Solusi**:
- Ini normal untuk free tier
- Klik tombol "Visit Site" untuk melanjutkan
- Pengunjung hanya perlu klik sekali per session

### Link Ngrok Tidak Bisa Diakses

**Cek**:
1. Apakah `npm run dev` masih berjalan?
2. Apakah ngrok masih berjalan?
3. Apakah koneksi internet stabil?
4. Coba restart ngrok

## 📱 Testing dari Device Lain

Untuk memastikan deployment berhasil:

1. **Dari HP/Tablet**:
   - Buka browser
   - Masukkan link ngrok
   - Klik "Visit Site" jika ada warning
   - Test fitur aplikasi

2. **Dari Komputer Lain**:
   - Buka browser
   - Akses link ngrok
   - Verifikasi semua fitur berfungsi

## 🎓 Untuk Laporan Tugas

### Format Laporan yang Disarankan

**1. Link Deployment**
\`\`\`
https://[your-id].ngrok-free.app
\`\`\`

**2. Screenshot**
- Screenshot 1: Kode di VS Code
- Screenshot 2: Aplikasi berjalan di browser
- Screenshot 3: Diagram PlantUML (4 diagram)
- Screenshot 4: Terminal ngrok

**3. Deskripsi**
- Nama aplikasi: AI Task Planner
- Teknologi: Next.js, TypeScript, Tailwind CSS
- Fitur: Task management dengan AI suggestions
- Aktor: User, AI Assistant, Admin

**4. Diagram PlantUML**
- Use Case Diagram
- Activity Diagram
- Sequence Diagram
- Class Diagram

Semua file diagram ada di folder: `ai-task-planner/diagrams/`

## ✅ Verifikasi Akhir

Sebelum submit, test checklist ini:

- [ ] Buka link ngrok di browser → Aplikasi muncul
- [ ] Buat tugas baru → Berhasil
- [ ] Klik "Minta Saran AI" → Saran muncul
- [ ] Simpan tugas → Muncul di daftar
- [ ] Klik statistik → Angka benar
- [ ] Test dari HP → Bisa diakses
- [ ] Screenshot lengkap → Sudah diambil
- [ ] Link dicopy → Siap untuk laporan

---

**Selamat! Aplikasi Anda sudah siap untuk dikumpulkan!** 🎉
