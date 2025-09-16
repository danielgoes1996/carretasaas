# 🚛 Carreta SaaS - Multi-tenant Platform

Backend y frontend profesional para SaaS multi-tenant desarrollado con Node.js, Express, TypeScript, React y PostgreSQL.

## 🏗️ Arquitectura

- **Multi-tenant**: Aislamiento completo por `empresa_id`
- **Backend**: Node.js + Express + TypeScript + Prisma ORM
- **Frontend**: React + TypeScript + Tailwind CSS + Vite
- **Base de datos**: PostgreSQL 15
- **Cache**: Redis (opcional)
- **Contenedorización**: Docker + Docker Compose

## 📁 Estructura del Proyecto

```
carreta-saas/
├── backend/                 # API Node.js + Express
│   ├── src/                 # Código fuente TypeScript
│   ├── prisma/             # Esquemas y migraciones
│   ├── Dockerfile          # Imagen de producción
│   ├── Dockerfile.dev      # Imagen de desarrollo
│   └── package.json
├── frontend/               # React + TypeScript
│   ├── src/                # Código fuente React
│   ├── public/             # Assets estáticos
│   ├── Dockerfile          # Imagen con Nginx
│   ├── Dockerfile.dev      # Imagen de desarrollo
│   └── package.json
├── scripts/                # Scripts de automatización
├── docker-compose.yml      # Producción
├── docker-compose.dev.yml  # Desarrollo
├── Makefile               # Comandos de desarrollo
└── README.md
```

## 🚀 Inicio Rápido

### Prerrequisitos

- Docker y Docker Compose
- Node.js 20+ (para desarrollo local)
- Git

### 1. Configuración Inicial

```bash
# Clonar el repositorio
git clone <url-del-repo>
cd carreta-saas

# Ejecutar configuración inicial
./scripts/setup.sh
```

### 2. Desarrollo

```bash
# Iniciar entorno de desarrollo
make dev
# o
./scripts/dev.sh

# La aplicación estará disponible en:
# 🌐 Frontend: http://localhost:3002
# 📡 Backend API: http://localhost:3001/api
# 📚 API Docs: http://localhost:3001/api/docs
```

### 3. Producción

```bash
# Iniciar entorno de producción
make up

# Ejecutar migraciones
make migrate
```

## 🛠️ Comandos de Desarrollo

| Comando | Descripción |
|---------|-------------|
| `make dev` | Inicia entorno de desarrollo |
| `make up` | Inicia entorno de producción |
| `make down` | Detiene todos los contenedores |
| `make build` | Construye todas las imágenes |
| `make logs` | Muestra logs de los contenedores |
| `make clean` | Limpia contenedores y volúmenes |
| `make install` | Instala dependencias localmente |
| `make migrate` | Ejecuta migraciones de BD |
| `make test` | Ejecuta pruebas |
| `make studio` | Abre Prisma Studio |

## 📡 API Endpoints

### 🔐 Autenticación
- `POST /api/auth/register` - Registrar empresa + usuario admin
- `POST /api/auth/login` - Iniciar sesión

### 👥 Usuarios (Requiere autenticación)
- `GET /api/usuarios` - Listar usuarios de la empresa
- `POST /api/usuarios` - Crear usuario (solo admins)

### 🏪 Clientes (Requiere autenticación)
- `GET /api/clientes` - Listar clientes con filtros
- `POST /api/clientes` - Crear cliente
- `GET /api/clientes/:id` - Obtener cliente específico
- `PUT /api/clientes/:id` - Actualizar cliente
- `DELETE /api/clientes/:id` - Desactivar cliente

## 🔒 Seguridad

- **JWT Authentication**: Tokens con expiración de 7 días
- **Password Hashing**: bcrypt con 12 salt rounds
- **Rate Limiting**: 100 requests por 15 minutos
- **CORS Protection**: Configurado para orígenes específicos
- **Helmet**: Headers de seguridad aplicados
- **Input Validation**: Zod para validación robusta
- **Multi-tenant Isolation**: Filtrado automático por empresa

## 🗄️ Base de Datos

### Modelos Principales

- **Empresa**: Entidad principal del tenant
- **Usuario**: Usuarios con roles (ADMIN/OPERADOR)
- **Cliente**: Puntos de venta con geolocalización

### Migraciones

```bash
# Ejecutar migraciones
docker-compose exec backend npx prisma migrate deploy

# Generar cliente Prisma
docker-compose exec backend npx prisma generate

# Abrir Prisma Studio
docker-compose exec backend npx prisma studio
```

## 🌍 Variables de Entorno

### Archivo `.env` principal:

```env
# Base de datos
POSTGRES_PASSWORD=your_secure_password
DATABASE_URL="postgresql://postgres:password@localhost:5432/carreta_saas"

# JWT Secret (generar con: openssl rand -base64 32)
JWT_SECRET="your_jwt_secret_key_minimum_32_characters"

# Configuración
NODE_ENV=development
PORT=3001
VITE_API_URL=http://localhost:3001/api
```

## 🧪 Testing

```bash
# Ejecutar todas las pruebas
make test

# Pruebas del backend
cd backend && npm test

# Pruebas del frontend
cd frontend && npm test
```

## 🚀 Despliegue

### Docker Compose (Recomendado)

```bash
# 1. Configurar variables de entorno de producción
cp .env.example .env
# Editar .env con valores de producción

# 2. Iniciar aplicación
docker-compose up -d

# 3. Ejecutar migraciones
docker-compose exec backend npx prisma migrate deploy
```

### Variables de Entorno de Producción

```env
NODE_ENV=production
POSTGRES_PASSWORD=secure_production_password
JWT_SECRET=super_secure_jwt_secret_for_production_minimum_32_chars
DATABASE_URL="postgresql://user:pass@host:5432/carreta_saas"
```

## 📊 Monitoreo

Los contenedores incluyen health checks:

```bash
# Verificar estado de los servicios
docker-compose ps

# Ver logs en tiempo real
docker-compose logs -f

# Health check manual
curl http://localhost:3001/api/health
```

## 🤝 Contribución

1. Fork el proyecto
2. Crear rama para feature (`git checkout -b feature/AmazingFeature`)
3. Commit cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

## 🆘 Soporte

- 📚 Documentación API: http://localhost:3001/api/docs
- 🐛 Reportar bugs: Crear issue en el repositorio
- 💬 Discusiones: GitHub Discussions

---

**Desarrollado con ❤️ para la gestión eficiente de puntos de venta**