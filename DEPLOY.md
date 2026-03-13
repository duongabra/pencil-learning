# Hướng Dẫn Deploy với Docker và CI/CD

## 📚 Mục Lục
1. [Tổng quan về CI/CD](#tổng-quan-về-cicd)
2. [Chuẩn bị](#chuẩn-bị)
3. [Deploy lên Railway (Miễn phí)](#deploy-lên-railway-miễn-phí)
4. [Deploy lên Render (Miễn phí)](#deploy-lên-render-miễn-phí)
5. [Test Local với Docker](#test-local-với-docker)
6. [Giải thích CI/CD Pipeline](#giải-thích-cicd-pipeline)

---

## Tổng quan về CI/CD

### CI (Continuous Integration) là gì?
- **Tự động chạy** khi bạn push code lên GitHub
- **Build và test** code để đảm bảo không có lỗi
- **Phát hiện sớm** các vấn đề trước khi deploy

### CD (Continuous Deployment) là gì?
- **Tự động deploy** lên production khi CI pass
- **Không cần** thao tác thủ công
- **Deploy nhanh** và nhất quán

### Workflow:
```
Code → Push GitHub → CI (Build/Test) → CD (Deploy) → Production
```

---

## Chuẩn bị

### 1. Tạo GitHub Repository

```bash
# Khởi tạo git (nếu chưa có)
git init

# Thêm remote repository
git remote add origin https://github.com/YOUR_USERNAME/nong-san-dashboard.git

# Commit và push code
git add .
git commit -m "Initial commit: Dashboard bán nông sản"
git branch -M main
git push -u origin main
```

### 2. Cài đặt Docker (cho local testing)

**Mac:**
```bash
# Cài Docker Desktop từ https://www.docker.com/products/docker-desktop
```

**Hoặc dùng Homebrew:**
```bash
brew install --cask docker
```

**Kiểm tra Docker:**
```bash
docker --version
docker-compose --version
```

---

## Deploy lên Railway (Miễn phí)

Railway là platform miễn phí, hỗ trợ Docker tốt, có domain free.

### Bước 1: Đăng ký Railway
1. Truy cập: https://railway.app
2. Đăng nhập bằng GitHub
3. Chọn "New Project"

### Bước 2: Connect GitHub Repository
1. Chọn "Deploy from GitHub repo"
2. Chọn repository `nong-san-dashboard`
3. Railway sẽ tự động detect Dockerfile

### Bước 3: Lấy Railway Token
1. Vào Settings → Tokens
2. Tạo token mới
3. Copy token

### Bước 4: Thêm Token vào GitHub Secrets
1. Vào GitHub repo → Settings → Secrets and variables → Actions
2. Click "New repository secret"
3. Name: `RAILWAY_TOKEN`
4. Value: Paste token từ Railway
5. Click "Add secret"

### Bước 5: Setup Domain (Miễn phí)
1. Trong Railway project → Settings → Networking
2. Click "Generate Domain"
3. Railway sẽ tạo domain free: `your-app.railway.app`
4. Domain sẽ tự động update khi deploy

### Bước 6: Deploy
- **Tự động**: Push code lên GitHub → CI/CD tự động deploy
- **Thủ công**: Railway sẽ tự build và deploy khi detect changes

---

## Deploy lên Render (Miễn phí)

Render cũng có free tier tốt, hỗ trợ Docker.

### Bước 1: Đăng ký Render
1. Truy cập: https://render.com
2. Đăng nhập bằng GitHub
3. Chọn "New +" → "Web Service"

### Bước 2: Connect Repository
1. Connect GitHub account
2. Chọn repository `nong-san-dashboard`
3. Render sẽ auto-detect Dockerfile

### Bước 3: Cấu hình
- **Name**: `nong-san-dashboard`
- **Region**: Singapore (gần Việt Nam nhất)
- **Branch**: `main`
- **Root Directory**: `.` (root)
- **Dockerfile Path**: `Dockerfile`
- **Docker Build Context**: `.`

### Bước 4: Environment Variables
- Không cần thêm gì cho app này (có thể thêm sau nếu cần)

### Bước 5: Deploy
- Click "Create Web Service"
- Render sẽ build và deploy tự động
- Domain free: `nong-san-dashboard.onrender.com`

---

## Test Local với Docker

### Build và chạy Docker image:

```bash
# Build image
docker build -t nong-san-dashboard .

# Chạy container
docker run -p 3000:3000 nong-san-dashboard

# Hoặc dùng docker-compose
docker-compose up
```

### Truy cập:
- Mở browser: http://localhost:3000

### Stop container:
```bash
# Nếu dùng docker run
docker ps  # Tìm container ID
docker stop <container-id>

# Nếu dùng docker-compose
docker-compose down
```

---

## Giải thích CI/CD Pipeline

### File: `.github/workflows/ci-cd.yml`

#### Job 1: `lint-and-test`
```yaml
- Checkout code từ GitHub
- Setup Node.js 18
- Install dependencies
- Chạy linter (kiểm tra code style)
- Chạy tests (nếu có)
```

#### Job 2: `build-docker`
```yaml
- Build Docker image
- Test image bằng cách chạy container
- Kiểm tra app có chạy được không
```

#### Job 3: `deploy`
```yaml
- Chỉ chạy khi push vào main/master
- Deploy lên Railway
- Tự động update domain
```

### Khi nào CI/CD chạy?
- ✅ Push code lên `main` hoặc `master` → Chạy tất cả jobs (CI + CD)
- ✅ Pull Request → Chỉ chạy CI (không deploy)
- ✅ Push vào branch khác → Chỉ chạy CI

---

## Các Platform Free Khác

### 1. **Fly.io** (Free tier tốt)
- Hỗ trợ Docker
- Domain free: `your-app.fly.dev`
- Setup: https://fly.io/docs/getting-started/

### 2. **Vercel** (Tốt nhất cho Next.js)
- Không cần Docker
- Domain free: `your-app.vercel.app`
- Setup đơn giản nhất

### 3. **Netlify**
- Hỗ trợ Docker
- Domain free: `your-app.netlify.app`

---

## Troubleshooting

### Docker build fail?
```bash
# Xem logs chi tiết
docker build -t nong-san-dashboard . --progress=plain --no-cache
```

### App không chạy trong Docker?
```bash
# Kiểm tra logs
docker logs <container-id>

# Vào trong container
docker exec -it <container-id> sh
```

### CI/CD không chạy?
- Kiểm tra file `.github/workflows/ci-cd.yml` có đúng không
- Kiểm tra GitHub Actions có enabled không (Settings → Actions)
- Xem logs trong tab "Actions" của GitHub repo

### Railway/Render deploy fail?
- Kiểm tra Dockerfile có đúng không
- Kiểm tra logs trong dashboard của Railway/Render
- Đảm bảo `RAILWAY_TOKEN` đã được thêm vào GitHub Secrets

---

## Tips & Best Practices

1. **Luôn test Docker local trước khi push**
   ```bash
   docker-compose up
   ```

2. **Kiểm tra logs khi có vấn đề**
   - Railway: Project → Deployments → View logs
   - Render: Dashboard → Service → Logs

3. **Environment Variables**
   - Thêm vào Railway/Render dashboard
   - Không commit `.env` vào git

4. **Monitor deployments**
   - Railway/Render sẽ gửi email khi deploy
   - GitHub Actions sẽ hiển thị status trong repo

---

## Next Steps

1. ✅ Setup GitHub repository
2. ✅ Push code lên GitHub
3. ✅ Đăng ký Railway hoặc Render
4. ✅ Connect repository và deploy
5. ✅ Thêm domain custom (optional)

Chúc bạn học tốt! 🚀
