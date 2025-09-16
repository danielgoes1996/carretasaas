import { Loader } from '@googlemaps/js-api-loader';

// Configuración del API Key
const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

// Interface para ubicaciones
export interface LocationData {
  lat: number;
  lng: number;
  nombre: string;
  direccion: string;
  source: 'search' | 'gps' | 'manual';
  placeId?: string;
  formattedAddress?: string;
}

// Interface para resultados de Places
export interface PlaceResult {
  placeId: string;
  name: string;
  formattedAddress: string;
  geometry: {
    location: {
      lat: number;
      lng: number;
    };
  };
  types: string[];
  photos?: google.maps.places.PlacePhoto[];
}

// Clase para manejar Google Maps Services con manejo de errores mejorado
export class GoogleMapsServiceSafe {
  private loader: Loader | null = null;
  private isLoaded = false;
  private isLoading = false;
  private loadError: string | null = null;
  private placesService: google.maps.places.PlacesService | null = null;
  private geocoder: google.maps.Geocoder | null = null;

  constructor() {
    // Validar API Key inmediatamente
    if (!GOOGLE_MAPS_API_KEY) {
      this.loadError = 'Google Maps API Key no configurado';
      console.error('❌ Google Maps API Key no configurado en las variables de entorno');
      return;
    }

    try {
      this.loader = new Loader({
        apiKey: GOOGLE_MAPS_API_KEY,
        version: 'weekly',
        libraries: ['places', 'geocoding'],
        language: 'es',
        region: 'MX'
      });
    } catch (error) {
      this.loadError = 'Error al crear Loader de Google Maps';
      console.error('❌ Error al crear Loader:', error);
    }
  }

  /**
   * Verifica si Google Maps está disponible
   */
  isAvailable(): boolean {
    return this.loadError === null && this.loader !== null;
  }

  /**
   * Obtiene el error de carga si existe
   */
  getError(): string | null {
    return this.loadError;
  }

  /**
   * Inicializa los servicios de Google Maps con manejo de errores mejorado
   */
  async initialize(): Promise<boolean> {
    if (this.isLoaded) return true;
    if (this.isLoading) return false;
    if (!this.isAvailable()) return false;

    this.isLoading = true;

    try {
      console.log('🔄 Inicializando Google Maps...');

      await this.loader!.load();
      console.log('✅ Google Maps API cargado');

      // Verificar que google.maps está disponible
      if (typeof google === 'undefined' || !google.maps) {
        throw new Error('Google Maps API no está disponible');
      }

      // Crear un div temporal para inicializar PlacesService
      const tempDiv = document.createElement('div');
      const tempMap = new google.maps.Map(tempDiv, {
        center: { lat: 19.4326, lng: -99.1332 },
        zoom: 10
      });

      this.placesService = new google.maps.places.PlacesService(tempMap);
      this.geocoder = new google.maps.Geocoder();

      this.isLoaded = true;
      console.log('✅ Google Maps Services inicializados correctamente');

      return true;

    } catch (error: any) {
      this.loadError = `Error al cargar Google Maps: ${error.message}`;
      console.error('❌ Error al cargar Google Maps:', error);
      return false;
    } finally {
      this.isLoading = false;
    }
  }

  /**
   * Busca lugares usando Google Places API con manejo de errores
   */
  async searchPlaces(query: string): Promise<PlaceResult[]> {
    if (!this.isAvailable()) {
      throw new Error(this.loadError || 'Google Maps no está disponible');
    }

    const initialized = await this.initialize();
    if (!initialized) {
      throw new Error(this.loadError || 'No se pudo inicializar Google Maps');
    }

    if (!this.placesService) {
      throw new Error('Places Service no está disponible');
    }

    return new Promise((resolve, reject) => {
      const request: google.maps.places.TextSearchRequest = {
        query,
        language: 'es',
        region: 'mx'
      };

      const timeout = setTimeout(() => {
        reject(new Error('Timeout en búsqueda de lugares'));
      }, 10000); // 10 segundos timeout

      this.placesService!.textSearch(request, (results, status) => {
        clearTimeout(timeout);

        if (status === google.maps.places.PlacesServiceStatus.OK && results) {
          const places: PlaceResult[] = results.slice(0, 5).map(place => ({
            placeId: place.place_id || '',
            name: place.name || '',
            formattedAddress: place.formatted_address || '',
            geometry: {
              location: {
                lat: place.geometry?.location?.lat() || 0,
                lng: place.geometry?.location?.lng() || 0
              }
            },
            types: place.types || [],
            photos: place.photos
          }));

          resolve(places);
        } else {
          console.error('Error en Places API:', status);
          reject(new Error(`Error en búsqueda: ${status}`));
        }
      });
    });
  }

  /**
   * Convierte coordenadas a dirección usando Geocoding API con manejo de errores
   */
  async reverseGeocode(lat: number, lng: number): Promise<string> {
    if (!this.isAvailable()) {
      throw new Error(this.loadError || 'Google Maps no está disponible');
    }

    const initialized = await this.initialize();
    if (!initialized) {
      throw new Error(this.loadError || 'No se pudo inicializar Google Maps');
    }

    if (!this.geocoder) {
      throw new Error('Geocoder no está disponible');
    }

    return new Promise((resolve, reject) => {
      const latlng = new google.maps.LatLng(lat, lng);

      const timeout = setTimeout(() => {
        resolve(`Coordenadas: ${lat.toFixed(6)}, ${lng.toFixed(6)}`);
      }, 5000); // 5 segundos timeout

      this.geocoder!.geocode({ location: latlng }, (results, status) => {
        clearTimeout(timeout);

        if (status === google.maps.GeocoderStatus.OK && results && results[0]) {
          resolve(results[0].formatted_address);
        } else {
          console.error('Error en Geocoding:', status);
          resolve(`Coordenadas: ${lat.toFixed(6)}, ${lng.toFixed(6)}`);
        }
      });
    });
  }

  /**
   * Crea un mapa en un elemento del DOM con manejo de errores
   */
  async createMap(
    element: HTMLElement,
    center: { lat: number; lng: number },
    zoom: number = 15
  ): Promise<google.maps.Map | null> {
    if (!this.isAvailable()) {
      throw new Error(this.loadError || 'Google Maps no está disponible');
    }

    const initialized = await this.initialize();
    if (!initialized) {
      throw new Error(this.loadError || 'No se pudo inicializar Google Maps');
    }

    try {
      const mapOptions: google.maps.MapOptions = {
        center,
        zoom,
        mapTypeId: google.maps.MapTypeId.ROADMAP,
        language: 'es',
        region: 'MX',
        streetViewControl: false,
        fullscreenControl: false,
        styles: [
          {
            featureType: 'poi',
            elementType: 'labels',
            stylers: [{ visibility: 'off' }]
          }
        ]
      };

      return new google.maps.Map(element, mapOptions);
    } catch (error) {
      console.error('Error creando mapa:', error);
      throw error;
    }
  }

  /**
   * Añade un marcador al mapa con manejo de errores
   */
  addMarker(
    map: google.maps.Map,
    position: { lat: number; lng: number },
    title?: string,
    draggable: boolean = false
  ): google.maps.Marker | null {
    try {
      return new google.maps.Marker({
        position,
        map,
        title,
        draggable,
        icon: {
          url: 'data:image/svg+xml,' + encodeURIComponent(`
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
              <path fill="#16a34a" d="M16 2C12.13 2 9 5.13 9 9c0 5.25 7 21 7 21s7-15.75 7-21c0-3.87-3.13-7-7-7z"/>
              <circle fill="white" cx="16" cy="9" r="3"/>
            </svg>
          `),
          scaledSize: new google.maps.Size(32, 32),
          anchor: new google.maps.Point(16, 32)
        }
      });
    } catch (error) {
      console.error('Error creando marcador:', error);
      return null;
    }
  }

  /**
   * Verifica si la API está funcionando correctamente
   */
  async testConnection(): Promise<boolean> {
    try {
      const initialized = await this.initialize();
      if (!initialized) return false;

      // Test básico de geocoding
      await this.reverseGeocode(19.4326, -99.1332);
      return true;
    } catch (error) {
      console.error('Test de conexión falló:', error);
      return false;
    }
  }
}

// Instancia singleton del servicio
export const googleMapsServiceSafe = new GoogleMapsServiceSafe();