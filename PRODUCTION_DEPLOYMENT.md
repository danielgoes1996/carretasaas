# 🚀 Carreta SaaS - Production Deployment Guide

## 📋 **Overview**
This guide provides comprehensive instructions for deploying the carreta-saas application to production environments. The application has been refactored and optimized for production readiness.

---

## 🏗 **Architecture Overview**

### **Application Structure:**
```
carreta-saas/
├── frontend/          # React/Vite frontend application
├── backend/           # Express.js API server
├── docker-compose.yml # Production Docker configuration
└── scripts/          # Deployment automation scripts
```

### **Technology Stack:**
- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS
- **Backend**: Node.js, Express.js, TypeScript, Prisma ORM
- **Database**: PostgreSQL
- **Cache**: Redis (optional)
- **Containerization**: Docker & Docker Compose

---

## 🐳 **Docker Deployment (Recommended)**

### **Prerequisites:**
- Docker Engine 20.10+
- Docker Compose 2.0+
- 2GB+ RAM
- 10GB+ disk space

### **Environment Configuration:**

#### **1. Create Production Environment File:**
```bash
# Copy example environment
cp .env.example .env

# Edit with production values
nano .env
```

#### **2. Required Environment Variables:**
```bash
# Database Configuration
POSTGRES_PASSWORD=your_secure_password_here
DATABASE_URL=postgresql://postgres:your_secure_password_here@postgres:5432/carreta_saas?schema=public

# JWT Security
JWT_SECRET=your_jwt_secret_key_256_bits_minimum

# Frontend Configuration
VITE_API_URL=https://your-domain.com/api

# Optional: Google Maps (for location features)
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key

# Optional: External Database (instead of local PostgreSQL)
# DATABASE_URL=postgresql://user:password@external-db-host:5432/carreta_saas
```

### **3. Production Deployment:**

#### **Quick Start:**
```bash
# Clone repository
git clone <your-repo-url>
cd carreta-saas

# Configure environment
cp .env.example .env
# Edit .env with your production values

# Deploy with Docker Compose
make up
# OR
docker-compose up --build -d
```

#### **Step-by-Step Deployment:**
```bash
# 1. Build images
docker-compose build

# 2. Start services in background
docker-compose up -d

# 3. Check service status
docker-compose ps

# 4. View logs
docker-compose logs -f

# 5. Run database migrations
docker-compose exec backend npx prisma migrate deploy

# 6. Generate Prisma client
docker-compose exec backend npx prisma generate
```

### **4. Service URLs:**
- **Frontend**: http://localhost:3002
- **Backend API**: http://localhost:3001
- **PostgreSQL**: localhost:5432
- **Redis**: localhost:6379 (if enabled)

---

## ☁️ **Cloud Deployment Options**

### **Option 1: AWS ECS/Fargate**

#### **1. Prerequisites:**
- AWS CLI configured
- ECR repositories created
- RDS PostgreSQL instance
- Application Load Balancer

#### **2. Build and Push Images:**
```bash
# Build and tag images
docker build -t carreta-frontend ./frontend
docker build -t carreta-backend ./backend

# Tag for ECR
docker tag carreta-frontend:latest <account>.dkr.ecr.<region>.amazonaws.com/carreta-frontend:latest
docker tag carreta-backend:latest <account>.dkr.ecr.<region>.amazonaws.com/carreta-backend:latest

# Push to ECR
docker push <account>.dkr.ecr.<region>.amazonaws.com/carreta-frontend:latest
docker push <account>.dkr.ecr.<region>.amazonaws.com/carreta-backend:latest
```

#### **3. ECS Task Definition:**
```json
{
  "family": "carreta-saas",
  "networkMode": "awsvpc",
  "requiresCompatibilities": ["FARGATE"],
  "cpu": "512",
  "memory": "1024",
  "containerDefinitions": [
    {
      "name": "backend",
      "image": "<account>.dkr.ecr.<region>.amazonaws.com/carreta-backend:latest",
      "portMappings": [{"containerPort": 3001}],
      "environment": [
        {"name": "NODE_ENV", "value": "production"},
        {"name": "DATABASE_URL", "value": "postgresql://..."}
      ]
    },
    {
      "name": "frontend",
      "image": "<account>.dkr.ecr.<region>.amazonaws.com/carreta-frontend:latest",
      "portMappings": [{"containerPort": 80}]
    }
  ]
}
```

### **Option 2: Google Cloud Run**

#### **1. Build and Deploy:**
```bash
# Enable required APIs
gcloud services enable run.googleapis.com cloudbuild.googleapis.com

# Deploy backend
gcloud run deploy carreta-backend \
  --source ./backend \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars NODE_ENV=production,DATABASE_URL=postgresql://...

# Deploy frontend
gcloud run deploy carreta-frontend \
  --source ./frontend \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars VITE_API_URL=https://carreta-backend-<hash>-uc.a.run.app/api
```

### **Option 3: DigitalOcean App Platform**

#### **1. App Spec Configuration:**
```yaml
name: carreta-saas
services:
- name: backend
  source_dir: /backend
  github:
    repo: your-org/carreta-saas
    branch: main
  run_command: npm start
  environment_slug: node-js
  instance_count: 1
  instance_size_slug: basic-xxs
  envs:
  - key: NODE_ENV
    value: production
  - key: DATABASE_URL
    value: ${db.DATABASE_URL}

- name: frontend
  source_dir: /frontend
  github:
    repo: your-org/carreta-saas
    branch: main
  build_command: npm run build
  run_command: npx serve dist
  environment_slug: node-js
  instance_count: 1
  instance_size_slug: basic-xxs

databases:
- name: db
  engine: PG
  version: "13"
```

---

## 🗄️ **Database Setup**

### **Option 1: Managed Database (Recommended)**

#### **AWS RDS:**
```bash
# Create RDS instance
aws rds create-db-instance \
  --db-instance-identifier carreta-saas-prod \
  --db-instance-class db.t3.micro \
  --engine postgres \
  --engine-version 15.4 \
  --allocated-storage 20 \
  --db-name carreta_saas \
  --master-username postgres \
  --master-user-password your_secure_password
```

#### **Google Cloud SQL:**
```bash
# Create Cloud SQL instance
gcloud sql instances create carreta-saas-prod \
  --database-version=POSTGRES_15 \
  --tier=db-f1-micro \
  --region=us-central1

# Create database
gcloud sql databases create carreta_saas --instance=carreta-saas-prod
```

### **Option 2: Self-Hosted Database**
If using the included PostgreSQL container, ensure:
- Regular backups are configured
- Data persistence with proper volumes
- Security hardening applied
- Monitoring setup

### **Database Migrations:**
```bash
# Run migrations in production
docker-compose exec backend npx prisma migrate deploy

# Or if deploying separately
npx prisma migrate deploy
```

---

## 🔐 **Security Configuration**

### **Environment Security:**
- **Never commit `.env` files** to version control
- **Use secrets management** (AWS Secrets Manager, Azure Key Vault, etc.)
- **Rotate secrets regularly** (JWT keys, database passwords)
- **Use HTTPS only** in production

### **Application Security:**
- **CORS configuration** properly set for your domain
- **Rate limiting** enabled in Express middleware
- **Helmet.js** security headers configured
- **Input validation** with Zod schemas

### **Infrastructure Security:**
- **VPC/Network isolation** for cloud deployments
- **Security groups/Firewall** rules restrictive
- **SSL/TLS certificates** properly configured
- **Database encryption** at rest and in transit

---

## 📊 **Monitoring & Logging**

### **Application Monitoring:**
```yaml
# docker-compose.yml addition for monitoring
services:
  prometheus:
    image: prom/prometheus
    ports:
      - "9090:9090"
    volumes:
      - ./monitoring/prometheus.yml:/etc/prometheus/prometheus.yml

  grafana:
    image: grafana/grafana
    ports:
      - "3000:3000"
    environment:
      - GF_SECURITY_ADMIN_PASSWORD=admin
```

### **Log Management:**
```bash
# View application logs
docker-compose logs -f backend
docker-compose logs -f frontend

# Production log aggregation
# Consider: ELK Stack, Fluentd, or cloud logging services
```

### **Health Checks:**
The application includes health check endpoints:
- **Backend**: `http://localhost:3001/api/health`
- **Frontend**: `http://localhost:3002/` (Nginx health)

---

## 🚀 **CI/CD Pipeline**

### **GitHub Actions Example:**
```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3

    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'

    - name: Install dependencies
      run: |
        cd frontend && npm ci
        cd ../backend && npm ci

    - name: Run tests
      run: |
        cd frontend && npm test
        cd ../backend && npm test

    - name: Build applications
      run: |
        cd frontend && npm run build
        cd ../backend && npm run build

    - name: Deploy to production
      # Add your deployment commands here
      run: echo "Deploy to your chosen platform"
```

---

## 📈 **Performance Optimization**

### **Frontend Optimization:**
- **Code splitting** with React.lazy()
- **Bundle analysis** with `npm run build -- --analyze`
- **Image optimization** and lazy loading
- **CDN** for static assets

### **Backend Optimization:**
- **Database connection pooling**
- **Redis caching** for frequently accessed data
- **API rate limiting** and request optimization
- **Gzip compression** enabled

### **Infrastructure Optimization:**
- **Auto-scaling** based on CPU/memory usage
- **Load balancing** for multiple instances
- **CDN** for global content delivery
- **Database read replicas** for scaling reads

---

## 🔄 **Backup & Recovery**

### **Database Backups:**
```bash
# Automated backup script
#!/bin/bash
BACKUP_DIR="/backups"
DATE=$(date +%Y%m%d_%H%M%S)

# Create backup
docker-compose exec -T postgres pg_dump -U postgres carreta_saas > "$BACKUP_DIR/backup_$DATE.sql"

# Keep only last 7 days
find $BACKUP_DIR -name "backup_*.sql" -mtime +7 -delete
```

### **Application Backups:**
- **Code**: Git repository with tags
- **Environment configs**: Securely stored separately
- **User uploads**: Regular file system backups
- **Logs**: Archived to long-term storage

---

## 🚨 **Troubleshooting**

### **Common Issues:**

#### **Frontend not loading:**
```bash
# Check frontend container
docker-compose logs frontend

# Common fixes:
# 1. Check VITE_API_URL environment variable
# 2. Verify backend is accessible
# 3. Check for build errors
```

#### **Backend API errors:**
```bash
# Check backend container
docker-compose logs backend

# Common fixes:
# 1. Verify DATABASE_URL connection
# 2. Check if migrations ran successfully
# 3. Validate JWT_SECRET is set
```

#### **Database connection issues:**
```bash
# Check database container
docker-compose logs postgres

# Test connection
docker-compose exec backend npx prisma db seed
```

### **Performance Issues:**
```bash
# Monitor resource usage
docker stats

# Check for memory leaks
docker-compose exec backend node --expose-gc --inspect=0.0.0.0:9229 dist/server.js
```

---

## 📞 **Support & Maintenance**

### **Regular Maintenance:**
- **Weekly**: Review application logs
- **Monthly**: Update dependencies
- **Quarterly**: Security audit and penetration testing
- **Yearly**: Architecture review and optimization

### **Emergency Procedures:**
1. **Incident Response**: Monitor alerts and logs
2. **Rollback Process**: Keep previous working images tagged
3. **Communication**: Notify stakeholders of issues
4. **Post-Mortem**: Document and learn from incidents

---

## 🎯 **Deployment Checklist**

### **Pre-Deployment:**
- [ ] **Environment configured** with production values
- [ ] **Secrets secured** and not in code
- [ ] **Database setup** and migrations ready
- [ ] **Domain/SSL** certificates configured
- [ ] **Monitoring** and logging enabled
- [ ] **Backup strategy** implemented

### **Deployment:**
- [ ] **Build successful** with no errors
- [ ] **Tests passing** frontend and backend
- [ ] **Images pushed** to registry
- [ ] **Services deployed** and health checks pass
- [ ] **Database migrated** successfully
- [ ] **DNS configured** and accessible

### **Post-Deployment:**
- [ ] **Functionality verified** on production URL
- [ ] **Performance metrics** within acceptable range
- [ ] **Monitoring alerts** configured
- [ ] **Team notified** of successful deployment
- [ ] **Documentation updated** with any changes

Your carreta-saas application is now production-ready with a clean, scalable architecture!