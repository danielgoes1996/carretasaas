# Carreta SaaS - Backend Multi-tenant

Backend profesional para SaaS multi-tenant desarrollado con Node.js, Express, TypeScript y Prisma (PostgreSQL).

## 🏗️ Arquitectura

- **Multi-tenant**: Aislamiento completo por `empresa_id`
- **Autenticación**: JWT + bcrypt para seguridad robusta
- **Base de datos**: PostgreSQL con Prisma ORM
- **Validación**: Zod para validación de esquemas
- **Seguridad**: Helmet, CORS, Rate limiting

## 📁 Estructura del Proyecto

```
carreta-saas/
├── src/
│   ├── config/           # Configuración de env y database
│   ├── controllers/      # Lógica de negocio
│   ├── middleware/       # Autenticación y manejo de errores
│   ├── routes/          # Definición de rutas
│   ├── utils/           # Utilidades (JWT, etc.)
│   └── server.ts        # Punto de entrada del servidor
├── prisma/
│   └── schema.prisma    # Esquema de base de datos
└── package.json
```

## 🚀 Inicio Rápido

### 1. Instalación

```bash
# Clonar el repositorio
git clone <url-del-repo>
cd carreta-saas

# Instalar dependencias
npm install
```

### 2. Configuración de Variables de Entorno

```bash
# Copiar archivo de ejemplo
cp .env.example .env

# Editar .env con tus configuraciones
nano .env
```

**Configuración para Supabase:**
```env
DATABASE_URL="postgresql://postgres:[PASSWORD]@[PROJECT_REF].supabase.co:5432/postgres"
JWT_SECRET="tu_jwt_secret_super_seguro_de_al_menos_32_caracteres"
PORT=3001
NODE_ENV=development
```

**Configuración local con PostgreSQL:**
```env
DATABASE_URL="postgresql://username:password@localhost:5432/carreta_saas"
JWT_SECRET="tu_jwt_secret_super_seguro_de_al_menos_32_caracteres"
PORT=3001
NODE_ENV=development
```

### 3. Base de Datos

```bash
# Generar cliente de Prisma
npm run prisma:generate

# Ejecutar migraciones
npm run prisma:migrate

# (Opcional) Abrir Prisma Studio
npm run prisma:studio
```

### 4. Ejecutar el Servidor

```bash
# Modo desarrollo
npm run dev

# Build para producción
npm run build
npm start
```

El servidor estará disponible en `http://localhost:3001`

## 📡 API Endpoints

### 🔐 Autenticación

**POST /api/auth/register**
Registra nueva empresa + usuario administrador
```json
{
  "empresa": {
    "nombre": "Mi Empresa",
    "rfc": "RFC123456789",
    "direccion": "Calle Principal 123",
    "email": "contacto@miempresa.com"
  },
  "usuario": {
    "nombre": "Juan Pérez",
    "email": "admin@miempresa.com",
    "password": "password123"
  }
}
```

**POST /api/auth/login**
```json
{
  "email": "admin@miempresa.com",
  "password": "password123"
}
```

### 👥 Usuarios (Requiere autenticación)

**POST /api/usuarios** (Solo administradores)
```json
{
  "nombre": "María García",
  "email": "maria@miempresa.com",
  "password": "password123",
  "rol": "OPERADOR"
}
```

**GET /api/usuarios**
Lista usuarios de la empresa autenticada

### 🏪 Clientes (Requiere autenticación)

**POST /api/clientes**
```json
{
  "nombre": "Tienda Central",
  "direccion": "Av. Reforma 456",
  "telefono": "+52555123456",
  "tipo": "Retail",
  "lat": 19.4326,
  "lng": -99.1332
}
```

**GET /api/clientes**
- Query params: `?search=tienda&activo=true&page=1&limit=10`

**GET /api/clientes/:id**
Obtener cliente específico

**PUT /api/clientes/:id**
Actualizar cliente

**DELETE /api/clientes/:id**
Desactivar cliente (soft delete)

## 🔒 Autenticación

Todas las rutas protegidas requieren header:
```
Authorization: Bearer <jwt_token>
```

El token JWT contiene:
```json
{
  "id": "user_id",
  "empresaId": "empresa_id",
  "rol": "ADMIN|OPERADOR"
}
```

## 🗄️ Modelo de Datos

### Empresa
- Entidad principal del tenant
- Un administrador por empresa al registrarse
- Relación 1:N con usuarios y clientes

### Usuario
- Email único globalmente
- Roles: ADMIN (puede crear usuarios) | OPERADOR
- Pertenece a una empresa

### Cliente
- Puntos de venta de la empresa
- Índice único por (nombre + dirección + empresaId)
- Soft delete con campo `activo`
- Coordenadas opcionales para geolocalización

## 🛡️ Seguridad Multi-tenant

- **Filtrado automático**: Todas las consultas filtran por `empresaId`
- **Validación de pertenencia**: Los recursos solo son accesibles por la empresa propietaria
- **Tokens JWT**: Contienen `empresaId` para aislamiento
- **Validación de duplicados**: Por empresa, no globalmente

## 📋 Ejemplos de Requests

### Flujo completo con curl:

```bash
# 1. Registrar empresa
curl -X POST http://localhost:3001/api/auth/register \\
  -H "Content-Type: application/json" \\
  -d '{
    "empresa": {
      "nombre": "Mi Empresa",
      "email": "contacto@miempresa.com"
    },
    "usuario": {
      "nombre": "Admin",
      "email": "admin@miempresa.com",
      "password": "password123"
    }
  }'

# 2. Login (obtener token)
curl -X POST http://localhost:3001/api/auth/login \\
  -H "Content-Type: application/json" \\
  -d '{
    "email": "admin@miempresa.com",
    "password": "password123"
  }'

# 3. Crear cliente (usar token del paso 2)
curl -X POST http://localhost:3001/api/clientes \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \\
  -d '{
    "nombre": "Tienda Centro",
    "direccion": "Calle Principal 123"
  }'

# 4. Listar clientes
curl -X GET http://localhost:3001/api/clientes \\
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## 🔧 Scripts Disponibles

```bash
npm run dev          # Servidor de desarrollo
npm run build        # Build para producción
npm start            # Ejecutar build de producción
npm run prisma:generate   # Generar cliente Prisma
npm run prisma:migrate    # Ejecutar migraciones
npm run prisma:studio     # Interface visual de BD
npm run prisma:reset      # Reset completo de BD
```

## 🚀 Deploy

### Preparación para producción:
1. Configurar `DATABASE_URL` de producción
2. Configurar `JWT_SECRET` seguro (32+ caracteres)
3. Ejecutar `npm run build`
4. Ejecutar migraciones en producción
5. Ejecutar `npm start`

### Variables de entorno de producción:
```env
NODE_ENV=production
DATABASE_URL="postgresql://..."
JWT_SECRET="secret_super_seguro_para_produccion"
PORT=3001
```

## 🧪 Testing

```bash
# Health check
curl http://localhost:3001/api/health
```

Respuesta esperada:
```json
{
  "ok": true,
  "message": "Carreta SaaS API funcionando correctamente",
  "timestamp": "2024-01-20T10:00:00.000Z"
}
```

## 📄 Licencia

MIT License - Ver archivo LICENSE para más detalles.

## 🆘 Soporte

Para reportar problemas o sugerir mejoras, crear un issue en el repositorio del proyecto.