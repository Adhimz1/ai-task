# AI Task Planner 🚀

Aplikasi pengelola tugas yang memberikan saran cerdas menggunakan AI Assistant.

## 📋 Deskripsi

AI Task Planner adalah aplikasi web modern yang membantu Anda mengelola tugas harian dengan bantuan kecerdasan buatan. Aplikasi ini memberikan saran otomatis untuk setiap tugas yang Anda buat, membantu Anda merencanakan dan menyelesaikan pekerjaan dengan lebih efisien.

## 👥 Aktor Sistem

1. **User (Pengguna)**: Orang yang membuat dan mengelola daftar tugas
2. **AI Assistant**: Komponen sistem yang memberikan saran otomatis terhadap tugas
3. **Admin**: Pengelola sistem yang memantau aktivitas dan statistik penggunaan

## ✨ Fitur Utama

- ✅ **Manajemen Tugas**: Buat, lihat, tandai selesai, dan hapus tugas
- 🤖 **AI Suggestions**: Dapatkan saran cerdas dari AI untuk setiap tugas
- 📊 **Statistik Real-time**: Pantau progress dengan statistik tugas
- 🎨 **UI Premium**: Desain modern dengan gradient dan animasi smooth
- 📱 **Responsive Design**: Tampil sempurna di desktop dan mobile
- 🌙 **Dark Mode**: Tema gelap yang nyaman untuk mata

## 🛠️ Teknologi

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Font**: Google Fonts (Inter)
- **Diagrams**: PlantUML

## 📦 Instalasi

### Prasyarat
- Node.js v18 atau lebih tinggi
- npm atau yarn

### Langkah Instalasi

1. Clone atau download repository ini

2. Masuk ke direktori project:
\`\`\`bash
cd ai-task-planner
\`\`\`

3. Install dependencies:
\`\`\`bash
npm install
\`\`\`

4. Jalankan development server:
\`\`\`bash
npm run dev
\`\`\`

5. Buka browser dan akses:
\`\`\`
http://localhost:3000
\`\`\`

## 🚀 Deployment

### Opsi 1: Docker (Recommended) 🐳

Cara termudah untuk deployment adalah menggunakan Docker:

1. Pastikan Docker sudah terinstall
2. Jalankan dengan Docker Compose:
\`\`\`bash
docker-compose up -d
\`\`\`
3. Akses aplikasi di `http://localhost:3000`

Lihat [DOCKER.md](DOCKER.md) untuk panduan lengkap Docker.

### Opsi 2: Ngrok (Development)

Untuk mendapatkan link publik sementara:

1. Pastikan aplikasi sudah berjalan di `localhost:3000`

2. Buka terminal baru dan jalankan:
\`\`\`bash
ngrok http 3000
\`\`\`

3. Copy link **Forwarding** yang muncul (contoh: `https://abcd-123.ngrok-free.app`)

4. Bagikan link tersebut untuk akses publik

## 📐 Diagram PlantUML

Semua diagram sistem tersedia di folder `diagrams/`:

- **Use Case Diagram**: Interaksi aktor dengan sistem
- **Activity Diagram**: Alur proses pembuatan tugas
- **Sequence Diagram**: Komunikasi antar komponen
- **Class Diagram**: Struktur kelas sistem

Lihat [diagrams/README.md](diagrams/README.md) untuk detail lebih lanjut.

## 📸 Screenshot

### Tampilan Utama
![Main Interface](screenshots/main-interface.png)

### AI Suggestion
![AI Suggestion](screenshots/ai-suggestion.png)

### Task List
![Task List](screenshots/task-list.png)

## 🎯 Cara Penggunaan

1. **Buat Tugas Baru**:
   - Masukkan judul tugas di kolom input
   - Klik "Minta Saran AI" untuk mendapatkan deskripsi otomatis
   - Atau tulis deskripsi manual
   - Klik "Simpan Tugas"

2. **Kelola Tugas**:
   - Klik checkbox untuk menandai tugas selesai
   - Klik ikon sampah untuk menghapus tugas
   - Lihat statistik dengan klik tombol "Statistik"

3. **Pantau Progress**:
   - Lihat total tugas dan tugas selesai
   - Scroll daftar tugas untuk melihat semua item

## 🏗️ Struktur Project

\`\`\`
ai-task-planner/
├── app/
│   ├── globals.css          # Global styles & animations
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Main page component
├── diagrams/
│   ├── usecase.puml          # Use Case diagram
│   ├── activity.puml         # Activity diagram
│   ├── sequence.puml         # Sequence diagram
│   ├── class.puml            # Class diagram
│   └── README.md             # Diagram documentation
├── public/                   # Static assets
├── package.json              # Dependencies
├── tsconfig.json             # TypeScript config
├── tailwind.config.ts        # Tailwind config
└── README.md                 # This file
\`\`\`

## 🔮 Future Enhancements

- [ ] Integrasi dengan Google Gemini API atau OpenAI
- [ ] Database persistent (MongoDB/PostgreSQL)
- [ ] User authentication
- [ ] Task categories dan tags
- [ ] Due dates dan reminders
- [ ] Export tasks ke PDF/CSV
- [ ] Dark/Light mode toggle
- [ ] Multi-language support

## 📝 Catatan Pengembangan

Aplikasi ini dibuat sebagai demonstrasi konsep untuk:
- Implementasi Next.js dengan TypeScript
- Desain UI/UX modern dengan Tailwind CSS
- Pemodelan sistem dengan PlantUML
- Simulasi AI Assistant (dapat diintegrasikan dengan API nyata)

## 📄 Lisensi

MIT License - Bebas digunakan untuk keperluan pembelajaran dan pengembangan.

## 👨‍💻 Pengembang

Dibuat dengan ❤️ menggunakan Next.js dan AI

---

**Selamat menggunakan AI Task Planner!** 🎉
