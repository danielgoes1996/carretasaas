#!/bin/bash

# Carreta SaaS Development Setup Script

set -e

echo "🚀 Carreta SaaS Development Setup"
echo "================================="

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker first."
    exit 1
fi

# Check if .env file exists
if [ ! -f .env ]; then
    echo "📝 Creating .env file from template..."
    cp .env.example .env
    echo "⚠️  Please edit .env file with your configuration"
fi

# Create network if it doesn't exist
docker network create carreta-dev-network 2>/dev/null || true

# Start development environment
echo "🏗️ Starting development environment..."
docker-compose -f docker-compose.dev.yml up --build

echo "✅ Development environment is ready!"
echo "📡 Backend API: http://localhost:3001/api"
echo "🌐 Frontend: http://localhost:3002"
echo "📚 API Docs: http://localhost:3001/api/docs"