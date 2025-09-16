# 🗺️ Configuración de Google Maps API

## 📋 Instrucciones para Configurar Google Maps API

### 1. Crear Proyecto en Google Cloud Console

1. Ve a [Google Cloud Console](https://console.cloud.google.com/)
2. Crea un nuevo proyecto o selecciona uno existente
3. Asegúrate de que la facturación esté habilitada (Google Maps requiere una cuenta de facturación)

### 2. Habilitar APIs Necesarias

En Google Cloud Console, habilita las siguientes APIs:

- ✅ **Maps JavaScript API** - Para mostrar mapas
- ✅ **Places API** - Para búsqueda de lugares
- ✅ **Geocoding API** - Para convertir coordenadas a direcciones
- ✅ **Geolocation API** - Para ubicación GPS (opcional)

**Cómo habilitar:**
1. Ve a "APIs & Services" > "Library"
2. Busca cada API por nombre
3. Haz clic en cada una y presiona "Enable"

### 3. Crear API Key

1. Ve a "APIs & Services" > "Credentials"
2. Haz clic en "Create Credentials" > "API Key"
3. Copia tu API Key

### 4. Configurar Restricciones de Seguridad (Recomendado)

**Para Desarrollo Local:**
1. En "API restrictions", selecciona "Restrict key"
2. Marca las APIs que habilitaste:
   - Maps JavaScript API
   - Places API
   - Geocoding API
3. En "Website restrictions", agrega:
   - `http://localhost:*`
   - `http://127.0.0.1:*`

**Para Producción:**
- Agrega tu dominio real: `https://tudominio.com/*`

### 5. Configurar en la Aplicación

1. Copia tu API Key
2. Abre el archivo `.env.local` en la carpeta frontend
3. Reemplaza `your_google_maps_api_key_here` con tu API Key real:

```bash
VITE_GOOGLE_MAPS_API_KEY=AIzaSyD_tu_api_key_aqui
```

4. Reinicia el servidor de desarrollo:
```bash
npm run dev
```

## 🧪 Verificar que Funciona

1. Ve a la aplicación en http://localhost:5176
2. Navega a "Puntos de Venta"
3. Haz clic en "Registrar nuevo punto de venta"
4. Prueba cada método de ubicación:
   - **🔍 Búsqueda:** Busca "Starbucks CDMX" o lugares conocidos
   - **📍 GPS:** Permite acceso a ubicación (aparecerá popup del navegador)
   - **🗺️ Manual:** Arrastra el marcador rojo en el mapa

## ⚠️ Notas Importantes

- **Costos:** Google Maps tiene una capa gratuita mensual, después cobra por uso
- **Cuotas:** Revisa los límites diarios/mensuales en tu cuenta
- **Seguridad:** Nunca subas tu API Key a repositorios públicos
- **Restricciones:** Configura siempre restricciones para evitar uso no autorizado

## 🐛 Solución de Problemas

### Error: "Google Maps JavaScript API not loaded"
- Verifica que tu API Key esté correcta en `.env.local`
- Asegúrate de que Maps JavaScript API esté habilitada

### Error: "This API project is not authorized"
- Verifica las restricciones de tu API Key
- Asegúrate de que `localhost` esté permitido

### La búsqueda no funciona
- Verifica que Places API esté habilitada
- Revisa la consola del navegador para errores específicos

### El GPS no funciona
- Asegúrate de estar usando HTTPS (en producción)
- Verifica permisos del navegador
- En desarrollo, `localhost` funciona con HTTP

## 💰 Estimación de Costos (Precios aproximados de Google)

- **Maps JavaScript API:** $7 USD por 1,000 mapas cargados
- **Places API - Text Search:** $32 USD por 1,000 búsquedas
- **Geocoding API:** $5 USD por 1,000 requests

**Capa Gratuita Mensual:**
- Maps JavaScript: $200 USD de crédito = ~28,000 mapas
- Places API: $200 USD de crédito = ~6,200 búsquedas
- Geocoding: $200 USD de crédito = ~40,000 requests

Para una aplicación pequeña, es muy probable que no excedas la capa gratuita.