# Dashboard Bán Nông Sản Việt Nam

Dashboard quản lý bán nông sản Việt Nam được xây dựng với Next.js 14, TypeScript và Tailwind CSS.

## ✨ Tính năng

- 📊 Dashboard với thống kê tổng quan
- 📦 Quản lý sản phẩm nông sản
- 🛒 Theo dõi đơn hàng
- 📈 Biểu đồ doanh thu theo tháng
- 🎨 UI/UX hoài cổ với màu sắc vintage
- 🐳 Docker support
- 🔄 CI/CD với GitHub Actions

## 🚀 Quick Start

### Development

```bash
# Cài đặt dependencies
npm install

# Chạy development server
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000) để xem kết quả.

### Docker

```bash
# Build và chạy với Docker
docker build -t nong-san-dashboard .
docker run -p 3000:3000 nong-san-dashboard

# Hoặc dùng docker-compose
docker-compose up

# Hoặc dùng Makefile
make build
make run
```

### Deploy

Xem hướng dẫn chi tiết trong:
- **[QUICK_START.md](./QUICK_START.md)** - Deploy trong 5 phút
- **[DEPLOY.md](./DEPLOY.md)** - Hướng dẫn đầy đủ về CI/CD và Docker

## 📁 Cấu trúc thư mục

```
.
├── app/
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Trang chủ
│   └── globals.css      # Global styles
├── components/
│   ├── Dashboard.tsx    # Component chính
│   ├── Sidebar.tsx      # Sidebar navigation
│   ├── Header.tsx       # Header với search
│   ├── StatsGrid.tsx    # Thẻ thống kê
│   ├── ProductsCard.tsx # Danh sách sản phẩm
│   ├── OrdersCard.tsx   # Danh sách đơn hàng
│   └── ChartCard.tsx    # Biểu đồ doanh thu
├── .github/
│   └── workflows/
│       └── ci-cd.yml    # GitHub Actions CI/CD
├── Dockerfile           # Production Docker image
├── Dockerfile.dev       # Development Docker image
├── docker-compose.yml   # Production compose
├── docker-compose.dev.yml # Development compose
├── railway.json         # Railway config
├── render.yaml          # Render config
├── Makefile             # Helper commands
├── tailwind.config.ts   # Tailwind configuration
└── package.json
```

## 🛠️ Công nghệ sử dụng

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Recharts** - Biểu đồ
- **Material Symbols** - Icons
- **Docker** - Containerization
- **GitHub Actions** - CI/CD

## 🎨 Màu sắc (Vintage Style)

- Primary: `#8B4513` (Nâu cổ)
- Secondary: `#D4A574` (Vàng cổ)
- Accent: `#CD853F` (Cam cổ)
- Background: `#F5E6D3` (Be nhạt)
- Paper: `#FFF8DC` (Cream)
- Success: `#6B8E23` (Xanh lá cổ)
- Warning: `#B8860B` (Vàng cổ)

## 📚 Tài liệu

- **[QUICK_START.md](./QUICK_START.md)** - Hướng dẫn deploy nhanh
- **[DEPLOY.md](./DEPLOY.md)** - Hướng dẫn chi tiết về CI/CD và Docker

## 🐳 Docker Commands

```bash
# Build production image
docker build -t nong-san-dashboard .

# Run production container
docker run -p 3000:3000 nong-san-dashboard

# Development với hot reload
docker-compose -f docker-compose.dev.yml up

# Xem logs
docker logs <container-id>

# Stop container
docker stop <container-id>
```

## 🔄 CI/CD

CI/CD pipeline tự động:
1. ✅ Lint và test code
2. ✅ Build Docker image
3. ✅ Test Docker image
4. ✅ Deploy lên Railway/Render

Xem file `.github/workflows/ci-cd.yml` để hiểu chi tiết.

## 🌐 Deploy Platforms

- **Railway** (Khuyến nghị) - Free tier tốt, domain free
- **Render** - Free tier, domain free
- **Fly.io** - Free tier, domain free
- **Vercel** - Tốt nhất cho Next.js (không cần Docker)

## 📝 Scripts

```bash
npm run dev      # Development server
npm run build    # Build production
npm run start    # Start production server
npm run lint     # Run linter

# Docker commands (cần Make)
make build       # Build Docker image
make run         # Run Docker container
make stop        # Stop container
make clean       # Clean up
make test-docker # Build và test
```

## 📄 License

MIT
