#!/bin/bash

# Carreta SaaS Initial Setup Script

set -e

echo "🏗️ Carreta SaaS - Initial Setup"
echo "==============================="

# Check dependencies
check_dependency() {
    if ! command -v $1 &> /dev/null; then
        echo "❌ $1 is not installed. Please install it first."
        exit 1
    fi
}

echo "🔍 Checking dependencies..."
check_dependency "docker"
check_dependency "docker-compose"
check_dependency "node"
check_dependency "npm"

# Create .env files if they don't exist
echo "📝 Setting up environment files..."
[ ! -f .env ] && cp .env.example .env
[ ! -f backend/.env ] && cp backend/.env.example backend/.env
[ ! -f frontend/.env ] && cp frontend/.env.example frontend/.env

# Generate JWT secret if using default
if grep -q "tu_jwt_secret_super_seguro" .env; then
    echo "🔐 Generating secure JWT secret..."
    if command -v openssl &> /dev/null; then
        JWT_SECRET=$(openssl rand -base64 32)
        sed -i.bak "s/tu_jwt_secret_super_seguro_de_al_menos_32_caracteres/$JWT_SECRET/g" .env
        sed -i.bak "s/tu_jwt_secret_super_seguro_de_al_menos_32_caracteres/$JWT_SECRET/g" backend/.env
        rm .env.bak backend/.env.bak 2>/dev/null || true
    else
        echo "⚠️ OpenSSL not found. Please update JWT_SECRET in .env files manually."
    fi
fi

# Make scripts executable
chmod +x scripts/*.sh

echo "📦 Installing local dependencies (for IDE support)..."
cd backend && npm install && cd ..
cd frontend && npm install && cd ..

echo "🐳 Building Docker images..."
docker-compose build

echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Review and edit .env files with your configuration"
echo "2. Run 'make dev' or './scripts/dev.sh' to start development"
echo "3. Visit http://localhost:3000 for the frontend"
echo "4. Visit http://localhost:3001/api/docs for API documentation"