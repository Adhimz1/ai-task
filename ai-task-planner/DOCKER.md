# 🐳 Docker Deployment Guide

Panduan lengkap untuk menjalankan AI Task Planner menggunakan Docker.

## 📋 Prasyarat

- Docker Desktop (Windows/Mac) atau Docker Engine (Linux)
- Docker Compose (biasanya sudah termasuk dalam Docker Desktop)

### Instalasi Docker

**Windows:**
1. Download [Docker Desktop for Windows](https://www.docker.com/products/docker-desktop)
2. Install dan restart komputer
3. Verifikasi instalasi:
```bash
docker --version
docker-compose --version
```

**Mac:**
1. Download [Docker Desktop for Mac](https://www.docker.com/products/docker-desktop)
2. Install aplikasi
3. Verifikasi instalasi (sama seperti Windows)

**Linux:**
```bash
# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Install Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose
```

## 🚀 Cara Menggunakan

### Opsi 1: Menggunakan Docker Compose (Recommended)

Docker Compose adalah cara termudah untuk menjalankan aplikasi.

#### 1. Build dan Jalankan
```bash
# Build image dan jalankan container
docker-compose up -d
```

#### 2. Akses Aplikasi
Buka browser dan akses:
```
http://localhost:3000
```

#### 3. Lihat Logs
```bash
# Lihat logs real-time
docker-compose logs -f

# Lihat logs terakhir
docker-compose logs --tail=100
```

#### 4. Stop Aplikasi
```bash
# Stop container (data tetap ada)
docker-compose stop

# Stop dan hapus container
docker-compose down
```

#### 5. Rebuild Setelah Update Code
```bash
# Rebuild image dan restart
docker-compose up -d --build
```

### Opsi 2: Menggunakan Docker Manual

Jika Anda ingin lebih kontrol, gunakan perintah Docker langsung.

#### 1. Build Image
```bash
docker build -t ai-task-planner:latest .
```

#### 2. Jalankan Container
```bash
docker run -d \
  --name ai-task-planner \
  -p 3000:3000 \
  --restart unless-stopped \
  ai-task-planner:latest
```

#### 3. Lihat Container yang Berjalan
```bash
docker ps
```

#### 4. Stop Container
```bash
docker stop ai-task-planner
```

#### 5. Start Container Lagi
```bash
docker start ai-task-planner
```

#### 6. Hapus Container
```bash
docker rm ai-task-planner
```

## 🔧 Konfigurasi Lanjutan

### Custom Port

Jika port 3000 sudah digunakan, ubah port di `docker-compose.yml`:

```yaml
ports:
  - "8080:3000"  # Akses via localhost:8080
```

Atau dengan Docker manual:
```bash
docker run -d -p 8080:3000 ai-task-planner:latest
```

### Environment Variables

Tambahkan environment variables di `docker-compose.yml`:

```yaml
environment:
  - NODE_ENV=production
  - PORT=3000
  - CUSTOM_VAR=value
```

Atau dengan Docker manual:
```bash
docker run -d \
  -e NODE_ENV=production \
  -e CUSTOM_VAR=value \
  -p 3000:3000 \
  ai-task-planner:latest
```

### Volume Mounting (Development)

Untuk development dengan hot-reload:

```yaml
services:
  ai-task-planner:
    build:
      context: .
      target: builder  # Use builder stage
    volumes:
      - .:/app
      - /app/node_modules
    command: npm run dev
```

## 📊 Monitoring

### Health Check

Cek kesehatan container:
```bash
docker inspect --format='{{json .State.Health}}' ai-task-planner
```

### Resource Usage

Lihat penggunaan CPU dan Memory:
```bash
docker stats ai-task-planner
```

### Logs

```bash
# Real-time logs
docker logs -f ai-task-planner

# Last 100 lines
docker logs --tail=100 ai-task-planner

# Logs dengan timestamp
docker logs -t ai-task-planner
```

## 🐛 Troubleshooting

### Container Tidak Bisa Start

1. Cek logs:
```bash
docker logs ai-task-planner
```

2. Cek port conflict:
```bash
# Windows
netstat -ano | findstr :3000

# Linux/Mac
lsof -i :3000
```

3. Rebuild image:
```bash
docker-compose down
docker-compose build --no-cache
docker-compose up -d
```

### Image Terlalu Besar

Dockerfile sudah menggunakan multi-stage build untuk optimasi. Cek ukuran:
```bash
docker images ai-task-planner
```

### Permission Issues (Linux)

```bash
# Fix ownership
sudo chown -R $USER:$USER .

# Run with sudo
sudo docker-compose up -d
```

## 🌐 Deployment ke Production

### 1. Build Production Image

```bash
docker build -t ai-task-planner:v1.0.0 .
```

### 2. Tag untuk Registry

```bash
# Docker Hub
docker tag ai-task-planner:v1.0.0 username/ai-task-planner:v1.0.0

# Push ke Docker Hub
docker push username/ai-task-planner:v1.0.0
```

### 3. Deploy ke Server

Di server production:
```bash
# Pull image
docker pull username/ai-task-planner:v1.0.0

# Run container
docker run -d \
  --name ai-task-planner \
  -p 80:3000 \
  --restart always \
  username/ai-task-planner:v1.0.0
```

### 4. Dengan Reverse Proxy (Nginx)

Contoh konfigurasi Nginx:
```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## 📦 Docker Hub

### Publish ke Docker Hub

1. Login:
```bash
docker login
```

2. Tag image:
```bash
docker tag ai-task-planner:latest yourusername/ai-task-planner:latest
```

3. Push:
```bash
docker push yourusername/ai-task-planner:latest
```

4. Pull di komputer lain:
```bash
docker pull yourusername/ai-task-planner:latest
docker run -d -p 3000:3000 yourusername/ai-task-planner:latest
```

## 🔐 Security Best Practices

✅ **Sudah Diterapkan:**
- Multi-stage build untuk ukuran image minimal
- Non-root user (nextjs:nodejs)
- Production dependencies only
- Health checks
- Restart policy

📝 **Rekomendasi Tambahan:**
- Gunakan secrets untuk sensitive data
- Scan image untuk vulnerabilities:
  ```bash
  docker scan ai-task-planner:latest
  ```
- Update base image secara berkala
- Gunakan specific version tags (bukan `latest`)

## 📚 Perintah Berguna

```bash
# Lihat semua container
docker ps -a

# Lihat semua images
docker images

# Hapus unused images
docker image prune

# Hapus semua (hati-hati!)
docker system prune -a

# Masuk ke container
docker exec -it ai-task-planner sh

# Copy file dari/ke container
docker cp ai-task-planner:/app/file.txt ./
docker cp ./file.txt ai-task-planner:/app/

# Export image
docker save ai-task-planner:latest > ai-task-planner.tar

# Import image
docker load < ai-task-planner.tar
```

## 🎯 Quick Reference

| Perintah | Deskripsi |
|----------|-----------|
| `docker-compose up -d` | Start aplikasi |
| `docker-compose down` | Stop aplikasi |
| `docker-compose logs -f` | Lihat logs |
| `docker-compose restart` | Restart aplikasi |
| `docker-compose ps` | Status container |
| `docker-compose build` | Build ulang image |

---

**Happy Dockerizing! 🐳**
