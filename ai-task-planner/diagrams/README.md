# AI Task Planner - PlantUML Diagrams

Folder ini berisi diagram PlantUML untuk sistem AI Task Planner.

## Cara Menggunakan

1. **Online Editor**: 
   - Kunjungi [PlantUML Online Editor](http://www.plantuml.com/plantuml/uml/)
   - Copy-paste isi file `.puml` ke editor
   - Diagram akan otomatis ter-generate

2. **VS Code Extension**:
   - Install extension "PlantUML" di VS Code
   - Buka file `.puml`
   - Tekan `Alt+D` untuk preview

## Daftar Diagram

### 1. Use Case Diagram (`usecase.puml`)
Menampilkan interaksi antara 3 aktor utama:
- **User**: Membuat, melihat, menandai, dan menghapus tugas
- **AI Assistant**: Memberikan saran otomatis
- **Admin**: Memantau statistik dan mengelola sistem

### 2. Activity Diagram (`activity.puml`)
Menggambarkan alur proses pembuatan tugas:
1. User input judul
2. Opsi minta saran AI
3. AI proses dan berikan saran
4. User pilih gunakan saran atau tulis manual
5. Simpan tugas
6. Update statistik

### 3. Sequence Diagram (`sequence.puml`)
Menunjukkan interaksi detail antar komponen:
- User ↔ Frontend (Next.js)
- Frontend ↔ Backend API
- Backend ↔ AI Service (Gemini/OpenAI)
- Flow data request dan response

### 4. Class Diagram (`class.puml`)
Struktur kelas sistem:
- **User**: Properti dan method pengguna
- **Task**: Model data tugas
- **AIService**: Service untuk AI processing
- **Admin**: Pengelola sistem
- **Statistics**: Data analytics

## Narasi Diagram (Humanized)

### Use Case
Bayangkan seorang pengguna bernama **Budi** ingin mengatur harinya. Budi berinteraksi dengan aplikasi untuk membuat tugas. Di belakang layar, ada **"Asisten AI"** yang siap membantu memberikan detail tugas, sementara seorang **Admin** memastikan sistem berjalan lancar untuk semua orang.

### Activity
Ketika Budi mengetik **"Belajar Masak"**, sistem tidak diam saja. Sistem langsung bertanya pada AI, *"Apa langkah-langkahnya?"*. Jika Budi suka sarannya, dia tinggal klik simpan. Jika tidak, dia bisa mengetik sendiri.

### Sequence
Ini seperti **percakapan cepat**:
1. Budi minta tolong ke Aplikasi
2. Aplikasi telepon AI
3. AI kasih jawaban
4. Aplikasi sampaikan lagi ke Budi

Semuanya terjadi dalam hitungan detik!

### Class
Ini adalah struktur **"tulang punggung"** aplikasi kita:
- Ada objek `User` yang punya identitas
- Objek `Task` sebagai catatan kerjanya
- `AIService` sebagai otak tambahan sistem
- `Admin` yang mengawasi semuanya
- `Statistics` untuk data analytics

## Export Diagram

Untuk export ke gambar:
1. Buka di PlantUML Online Editor
2. Klik tombol "PNG" atau "SVG"
3. Download hasilnya
4. Gunakan untuk dokumentasi/laporan
