# 🚀 Quick Start - Deploy trong 5 phút

## Bước 1: Test Docker Local (2 phút)

```bash
# Build image
docker build -t nong-san-dashboard .

# Chạy container
docker run -p 3000:3000 nong-san-dashboard

# Mở browser: http://localhost:3000
```

Hoặc dùng Makefile:
```bash
make build
make run
```

## Bước 2: Push lên GitHub (1 phút)

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/nong-san-dashboard.git
git push -u origin main
```

## Bước 3: Deploy lên Railway (2 phút)

1. Truy cập: https://railway.app
2. Đăng nhập bằng GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Chọn repository `nong-san-dashboard`
5. Railway tự động detect Dockerfile và deploy
6. Vào Settings → Networking → Generate Domain
7. ✅ Xong! App đã live tại `your-app.railway.app`

## Bước 4: Setup CI/CD (Tùy chọn)

1. Railway → Settings → Tokens → New Token
2. Copy token
3. GitHub → Repo → Settings → Secrets → New secret
   - Name: `RAILWAY_TOKEN`
   - Value: Paste token
4. ✅ Từ giờ mỗi khi push code → Tự động deploy!

---

## 🎯 Kết quả

- ✅ App chạy tại: `https://your-app.railway.app`
- ✅ CI/CD tự động khi push code
- ✅ Domain free từ Railway
- ✅ SSL tự động (HTTPS)

---

## 📚 Học thêm

Xem file `DEPLOY.md` để hiểu chi tiết về:
- CI/CD là gì
- Docker hoạt động như thế nào
- Troubleshooting
- Best practices
