# Panduan Instalasi dan Deployment

## Masalah PowerShell Execution Policy

Jika Anda mengalami error seperti:
\`\`\`
npm : File C:\\Program Files\\nodejs\\npm.ps1 cannot be loaded because running scripts is disabled
\`\`\`

### Solusi:

**Opsi 1: Set Execution Policy untuk Session Saat Ini**
\`\`\`powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
\`\`\`

**Opsi 2: Gunakan Command Prompt (CMD) sebagai gantinya**
1. Buka Command Prompt (bukan PowerShell)
2. Jalankan perintah npm seperti biasa

**Opsi 3: Set Execution Policy Permanent (Memerlukan Admin)**
\`\`\`powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
\`\`\`

## Instalasi Dependencies

Setelah mengatasi masalah di atas:

\`\`\`bash
# Install semua dependencies
npm install

# Atau menggunakan yarn
yarn install
\`\`\`

## Menjalankan Aplikasi

\`\`\`bash
# Development mode
npm run dev

# Production build
npm run build
npm start
\`\`\`

## Deployment dengan Ngrok

### 1. Install Ngrok

Download dari: https://ngrok.com/download

Atau install via npm:
\`\`\`bash
npm install -g ngrok
\`\`\`

### 2. Jalankan Aplikasi

\`\`\`bash
npm run dev
\`\`\`

### 3. Buka Terminal Baru dan Jalankan Ngrok

\`\`\`bash
ngrok http 3000
\`\`\`

### 4. Copy Link Forwarding

Anda akan melihat output seperti:
\`\`\`
Forwarding    https://abc123.ngrok-free.app -> http://localhost:3000
\`\`\`

Copy link `https://abc123.ngrok-free.app` untuk akses publik.

## Troubleshooting

### Port 3000 Sudah Digunakan

\`\`\`bash
# Gunakan port lain
npm run dev -- -p 3001
ngrok http 3001
\`\`\`

### Module Not Found

\`\`\`bash
# Hapus node_modules dan install ulang
rm -rf node_modules
npm install
\`\`\`

### Build Error

\`\`\`bash
# Clear Next.js cache
rm -rf .next
npm run dev
\`\`\`

## Verifikasi Instalasi

Setelah `npm install` selesai, pastikan folder `node_modules` sudah ada dan berisi dependencies.

Cek dengan:
\`\`\`bash
ls node_modules
# Atau di Windows
dir node_modules
\`\`\`

Anda seharusnya melihat folder seperti:
- next
- react
- react-dom
- typescript
- tailwindcss
- dll.
