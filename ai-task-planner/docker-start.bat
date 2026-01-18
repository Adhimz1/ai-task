@echo off
echo ================================
echo AI Task Planner - Docker Setup
echo ================================
echo.

REM Check if Docker is installed
docker --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Docker tidak terinstall!
    echo Silakan install Docker Desktop dari: https://www.docker.com/products/docker-desktop
    pause
    exit /b 1
)

echo [OK] Docker terdeteksi
echo.

REM Check if docker-compose is available
docker-compose --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Docker Compose tidak terinstall!
    pause
    exit /b 1
)

echo [OK] Docker Compose terdeteksi
echo.

echo Pilih opsi:
echo 1. Build dan jalankan aplikasi
echo 2. Stop aplikasi
echo 3. Lihat logs
echo 4. Rebuild aplikasi
echo 5. Hapus container dan image
echo.

set /p choice="Masukkan pilihan (1-5): "

if "%choice%"=="1" goto build_run
if "%choice%"=="2" goto stop
if "%choice%"=="3" goto logs
if "%choice%"=="4" goto rebuild
if "%choice%"=="5" goto cleanup
goto invalid

:build_run
echo.
echo [INFO] Building dan menjalankan aplikasi...
docker-compose up -d --build
if %errorlevel% equ 0 (
    echo.
    echo [SUCCESS] Aplikasi berhasil dijalankan!
    echo Akses di: http://localhost:3000
) else (
    echo.
    echo [ERROR] Gagal menjalankan aplikasi
)
goto end

:stop
echo.
echo [INFO] Menghentikan aplikasi...
docker-compose down
if %errorlevel% equ 0 (
    echo [SUCCESS] Aplikasi berhasil dihentikan
) else (
    echo [ERROR] Gagal menghentikan aplikasi
)
goto end

:logs
echo.
echo [INFO] Menampilkan logs (Ctrl+C untuk keluar)...
docker-compose logs -f
goto end

:rebuild
echo.
echo [INFO] Rebuilding aplikasi...
docker-compose down
docker-compose build --no-cache
docker-compose up -d
if %errorlevel% equ 0 (
    echo.
    echo [SUCCESS] Aplikasi berhasil di-rebuild!
    echo Akses di: http://localhost:3000
) else (
    echo.
    echo [ERROR] Gagal rebuild aplikasi
)
goto end

:cleanup
echo.
echo [WARNING] Ini akan menghapus container dan image!
set /p confirm="Lanjutkan? (y/n): "
if /i "%confirm%"=="y" (
    docker-compose down
    docker rmi ai-task-planner:latest 2>nul
    docker system prune -f
    echo [SUCCESS] Cleanup selesai
) else (
    echo [INFO] Cleanup dibatalkan
)
goto end

:invalid
echo.
echo [ERROR] Pilihan tidak valid!
goto end

:end
echo.
pause
