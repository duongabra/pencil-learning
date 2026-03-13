.PHONY: help build run stop clean test-docker

help: ## Hiển thị help
	@echo "Các lệnh có sẵn:"
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-15s\033[0m %s\n", $$1, $$2}'

build: ## Build Docker image
	docker build -t nong-san-dashboard .

run: ## Chạy Docker container
	docker run -p 3000:3000 --name nong-san-dashboard nong-san-dashboard

dev: ## Chạy development với Docker
	docker-compose -f docker-compose.dev.yml up

stop: ## Dừng container
	docker stop nong-san-dashboard || true
	docker rm nong-san-dashboard || true

clean: ## Xóa image và container
	docker stop nong-san-dashboard || true
	docker rm nong-san-dashboard || true
	docker rmi nong-san-dashboard || true

test-docker: build ## Build và test Docker image
	@echo "Building Docker image..."
	docker build -t nong-san-dashboard .
	@echo "Starting container..."
	docker run -d -p 3000:3000 --name nong-san-test nong-san-dashboard
	@sleep 5
	@echo "Testing application..."
	@curl -f http://localhost:3000 && echo "\n✅ Application is running!" || echo "\n❌ Application failed!"
	@echo "Stopping container..."
	docker stop nong-san-test
	docker rm nong-san-test
