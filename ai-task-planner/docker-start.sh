#!/bin/bash

echo "================================"
echo "AI Task Planner - Docker Setup"
echo "================================"
echo ""

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "[ERROR] Docker tidak terinstall!"
    echo "Silakan install Docker dari: https://www.docker.com/products/docker-desktop"
    exit 1
fi

echo "[OK] Docker terdeteksi"
echo ""

# Check if docker-compose is available
if ! command -v docker-compose &> /dev/null; then
    echo "[ERROR] Docker Compose tidak terinstall!"
    exit 1
fi

echo "[OK] Docker Compose terdeteksi"
echo ""

echo "Pilih opsi:"
echo "1. Build dan jalankan aplikasi"
echo "2. Stop aplikasi"
echo "3. Lihat logs"
echo "4. Rebuild aplikasi"
echo "5. Hapus container dan image"
echo ""

read -p "Masukkan pilihan (1-5): " choice

case $choice in
    1)
        echo ""
        echo "[INFO] Building dan menjalankan aplikasi..."
        docker-compose up -d --build
        if [ $? -eq 0 ]; then
            echo ""
            echo "[SUCCESS] Aplikasi berhasil dijalankan!"
            echo "Akses di: http://localhost:3000"
        else
            echo ""
            echo "[ERROR] Gagal menjalankan aplikasi"
        fi
        ;;
    2)
        echo ""
        echo "[INFO] Menghentikan aplikasi..."
        docker-compose down
        if [ $? -eq 0 ]; then
            echo "[SUCCESS] Aplikasi berhasil dihentikan"
        else
            echo "[ERROR] Gagal menghentikan aplikasi"
        fi
        ;;
    3)
        echo ""
        echo "[INFO] Menampilkan logs (Ctrl+C untuk keluar)..."
        docker-compose logs -f
        ;;
    4)
        echo ""
        echo "[INFO] Rebuilding aplikasi..."
        docker-compose down
        docker-compose build --no-cache
        docker-compose up -d
        if [ $? -eq 0 ]; then
            echo ""
            echo "[SUCCESS] Aplikasi berhasil di-rebuild!"
            echo "Akses di: http://localhost:3000"
        else
            echo ""
            echo "[ERROR] Gagal rebuild aplikasi"
        fi
        ;;
    5)
        echo ""
        echo "[WARNING] Ini akan menghapus container dan image!"
        read -p "Lanjutkan? (y/n): " confirm
        if [ "$confirm" = "y" ] || [ "$confirm" = "Y" ]; then
            docker-compose down
            docker rmi ai-task-planner:latest 2>/dev/null
            docker system prune -f
            echo "[SUCCESS] Cleanup selesai"
        else
            echo "[INFO] Cleanup dibatalkan"
        fi
        ;;
    *)
        echo ""
        echo "[ERROR] Pilihan tidak valid!"
        ;;
esac

echo ""
