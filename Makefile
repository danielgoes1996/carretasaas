# Carreta SaaS Development Commands
.PHONY: help dev simple up down build logs clean install migrate

# Default target
help:
	@echo "=== Carreta SaaS Development Commands ==="
	@echo "make dev     - Start development environment (local PostgreSQL)"
	@echo "make simple  - Start simple dev environment (Supabase connection)"
	@echo "make up      - Start production environment (full stack)"
	@echo "make down    - Stop all containers"
	@echo "make build   - Build all Docker images"
	@echo "make logs    - Show logs from all containers"
	@echo "make clean   - Remove containers and volumes"
	@echo "make install - Install dependencies in both projects"
	@echo "make migrate - Run database migrations"
	@echo "make test    - Run tests"

# Development environment (local PostgreSQL)
dev:
	@echo "🚀 Starting development environment..."
	@docker-compose -f docker-compose.dev.yml up --build

# Simple development environment (Supabase)
simple:
	@echo "🚀 Starting simple development environment..."
	@docker-compose -f docker-compose.simple.yml up --build

# Production environment
up:
	@echo "🚀 Starting production environment..."
	@docker-compose up --build -d

# Stop all containers
down:
	@echo "🛑 Stopping all containers..."
	@docker-compose -f docker-compose.dev.yml down 2>/dev/null || true
	@docker-compose -f docker-compose.simple.yml down 2>/dev/null || true
	@docker-compose down 2>/dev/null || true

# Build all images
build:
	@echo "🔨 Building all Docker images..."
	@docker-compose build

# Show logs
logs:
	@echo "📋 Showing logs..."
	@docker-compose logs -f

# Clean up everything
clean: down
	@echo "🧹 Cleaning up containers and volumes..."
	@docker system prune -f
	@docker volume prune -f

# Install dependencies locally (for IDE support)
install:
	@echo "📦 Installing backend dependencies..."
	@cd backend && npm install
	@echo "📦 Installing frontend dependencies..."
	@cd frontend && npm install

# Run database migrations
migrate:
	@echo "🗄️ Running database migrations..."
	@docker-compose exec backend npx prisma migrate deploy

# Generate Prisma client
generate:
	@echo "⚙️ Generating Prisma client..."
	@docker-compose exec backend npx prisma generate

# Run tests
test:
	@echo "🧪 Running tests..."
	@cd backend && npm test
	@cd frontend && npm test

# Database reset (development only)
db-reset:
	@echo "⚠️ Resetting development database..."
	@docker-compose -f docker-compose.dev.yml exec backend npx prisma migrate reset --force

# Open Prisma Studio
studio:
	@echo "🎨 Opening Prisma Studio..."
	@docker-compose exec backend npx prisma studio