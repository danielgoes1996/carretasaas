# 🚀 Carreta SaaS Frontend

Frontend moderno para el sistema SaaS multi-tenant de gestión de clientes con **branding dinámico**.

## ✨ Características

### 🎨 **Multi-Branding Dinámico**
- Colores, tipografía y logo personalizables por empresa
- Context API para gestión global del branding
- CSS Variables dinámicas
- Componentes que se adaptan automáticamente al branding

### 📱 **Design System Responsive**
- **Mobile-first** con breakpoints de Tailwind
- Componentes base reutilizables
- Tabla responsive que se convierte en cards en móvil
- Sidebar colapsable

### 🔧 **Stack Tecnológico**
- **Vite** + **React** + **TypeScript**
- **TailwindCSS** para styling
- **Context API** para estado global
- **Fetch API** para comunicación con backend

## 🏗️ Estructura del Proyecto

```
src/
├─ components/ui/        # Componentes base del design system
│   ├─ Button.tsx       # Botón con variantes (primary, secondary, outline, danger)
│   ├─ Input.tsx        # Input con label, error y helper text
│   ├─ Card.tsx         # Card con header, content y footer
│   ├─ Table.tsx        # Tabla responsive (desktop) / Cards (mobile)
│   ├─ Navbar.tsx       # Navbar con logo, menú y usuario
│   ├─ Sidebar.tsx      # Sidebar para navegación
│   ├─ Modal.tsx        # Modal y ConfirmModal
│   └─ index.ts         # Exports
├─ context/
│   └─ BrandingContext.tsx  # Context para branding dinámico
├─ layouts/
│   └─ DashboardLayout.tsx  # Layout principal con navbar + sidebar
├─ pages/
│   ├─ Login.tsx        # Página de autenticación
│   ├─ Clientes.tsx     # Gestión de clientes
│   └─ index.ts         # Exports
├─ services/
│   └─ api.ts           # Servicio para API calls
├─ types/
│   └─ index.ts         # TypeScript interfaces
├─ App.tsx              # App principal con routing y auth
└─ main.tsx             # Entry point
```

## 🎨 BrandingContext

El sistema de branding dinámico permite que cada empresa tenga su propia identidad visual:

```typescript
interface Branding {
  logoUrl?: string;
  primary: string;     // Color primario
  secondary: string;   // Color secundario
  neutral: string;     // Color neutral
  background: string;  // Color de fondo
  font: string;        // Tipografía
}
```

### Uso en componentes:

```typescript
import { useBranding, useBrandingClasses } from '../context/BrandingContext';

const MyComponent = () => {
  const { branding } = useBranding();
  const brandingClasses = useBrandingClasses();

  return (
    <div style={brandingClasses.styles.primary}>
      <h1 style={{ color: branding.primary }}>
        Mi Título
      </h1>
    </div>
  );
};
```

## 🧩 Componentes Base

### Button
```typescript
<Button variant="primary" size="md" fullWidth loading>
  Guardar
</Button>
```

### Input
```typescript
<Input
  label="Email"
  placeholder="tu@email.com"
  error="Email requerido"
  icon={<EmailIcon />}
/>
```

### Table (Responsive)
```typescript
<Table
  data={clientes}
  columns={columns}
  loading={loading}
  onRowClick={handleRowClick}
/>
```

### Modal
```typescript
<Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Título">
  <p>Contenido del modal</p>
</Modal>
```

## 📱 Responsividad

Todos los componentes están diseñados **mobile-first**:

- **Mobile**: Sidebar oculto, tabla → cards, navegación simplificada
- **Tablet**: Sidebar visible, tabla con scroll horizontal
- **Desktop**: Layout completo con sidebar fijo

### Breakpoints:
- `sm:` 640px+
- `md:` 768px+
- `lg:` 1024px+
- `xl:` 1280px+

## 🔌 Integración con Backend

### Autenticación
```typescript
// Login
const response = await apiService.login({ email, password });
// Auto-guarda token y actualiza branding

// Logout
apiUtils.clearSession();
```

### API Calls
```typescript
// Obtener clientes
const clientes = await apiService.getClientes({
  page: 1,
  limit: 10,
  search: 'tienda'
});

// Obtener branding
const branding = await apiService.getBranding();
```

## 🚀 Desarrollo

### Iniciar servidor de desarrollo:
```bash
npm run dev
```

### Build para producción:
```bash
npm run build
```

### Preview build:
```bash
npm run preview
```

## 🎯 Características Principales

### 🔐 **Autenticación**
- Login con credenciales
- Gestión automática de tokens JWT
- Redirección automática según estado de auth
- Logout con limpieza de sesión

### 👥 **Gestión de Clientes**
- Lista paginada y filtrable
- Vista responsive (tabla/cards)
- Modal de detalles
- Estadísticas rápidas
- Estados activo/inactivo

### 🎨 **Branding Personalizado**
- Carga automática desde API tras login
- Persistencia en localStorage
- Aplicación inmediata a toda la UI
- Fallback a branding por defecto

### 📊 **UX/UI**
- Loading states
- Error handling
- Form validation
- Responsive design
- Accessible components

## 🔧 Configuración

### Variables de entorno:
```env
VITE_API_URL=http://localhost:3001/api
```

### Personalización de colores por defecto:
```typescript
// src/context/BrandingContext.tsx
const defaultBranding: Branding = {
  primary: '#2E7D32',    // Verde Carreta
  secondary: '#FBC02D',  // Amarillo
  neutral: '#333333',    // Gris oscuro
  background: '#F5F5F5', // Gris claro
  font: 'Inter'
};
```

## 🎮 Demo

### Credenciales de prueba:
- **Email:** admin@branding.com
- **Password:** password123

### URLs:
- **Frontend:** http://localhost:5173
- **Backend:** http://localhost:3001
- **API Docs:** http://localhost:3001/api/docs

---

**🚀 ¡Carreta SaaS está listo para escalar con branding multi-tenant!**