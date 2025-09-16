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

// Clase para manejar Google Maps Services
export class GoogleMapsService {
  private loader: Loader;
  private isLoaded = false;
  private placesService: google.maps.places.PlacesService | null = null;
  private geocoder: google.maps.Geocoder | null = null;

  constructor() {
    if (!GOOGLE_MAPS_API_KEY) {
      console.error('❌ Google Maps API Key no configurado en las variables de entorno');
    }

    this.loader = new Loader({
      apiKey: GOOGLE_MAPS_API_KEY || '',
      version: 'weekly',
      libraries: ['places', 'geocoding', 'geometry'],
      language: 'es',
      region: 'MX'
    });
  }

  /**
   * Inicializa los servicios de Google Maps
   */
  async initialize(): Promise<void> {
    if (this.isLoaded) return;

    try {
      await this.loader.load();

      // Crear un div temporal para inicializar PlacesService
      const tempDiv = document.createElement('div');
      const tempMap = new google.maps.Map(tempDiv);

      this.placesService = new google.maps.places.PlacesService(tempMap);
      this.geocoder = new google.maps.Geocoder();

      this.isLoaded = true;
      console.log('✅ Google Maps Services inicializados correctamente');
    } catch (error) {
      console.error('❌ Error al cargar Google Maps:', error);
      throw new Error('No se pudo cargar Google Maps API');
    }
  }

  /**
   * Busca lugares usando Google Places API
   */
  async searchPlaces(query: string): Promise<PlaceResult[]> {
    if (!this.isLoaded) {
      await this.initialize();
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

      this.placesService!.textSearch(request, (results, status) => {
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
   * Obtiene detalles de un lugar específico
   */
  async getPlaceDetails(placeId: string): Promise<PlaceResult | null> {
    if (!this.isLoaded) {
      await this.initialize();
    }

    if (!this.placesService) {
      throw new Error('Places Service no está disponible');
    }

    return new Promise((resolve, reject) => {
      const request: google.maps.places.PlaceDetailsRequest = {
        placeId,
        fields: ['place_id', 'name', 'formatted_address', 'geometry', 'types', 'photos']
      };

      this.placesService!.getDetails(request, (place, status) => {
        if (status === google.maps.places.PlacesServiceStatus.OK && place) {
          const placeResult: PlaceResult = {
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
          };

          resolve(placeResult);
        } else {
          console.error('Error obteniendo detalles del lugar:', status);
          resolve(null);
        }
      });
    });
  }

  /**
   * Convierte coordenadas a dirección usando Geocoding API
   */
  async reverseGeocode(lat: number, lng: number): Promise<string> {
    if (!this.isLoaded) {
      await this.initialize();
    }

    if (!this.geocoder) {
      throw new Error('Geocoder no está disponible');
    }

    return new Promise((resolve, reject) => {
      const latlng = new google.maps.LatLng(lat, lng);

      this.geocoder!.geocode({ location: latlng }, (results, status) => {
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
   * Convierte dirección a coordenadas usando Geocoding API
   */
  async geocode(address: string): Promise<{ lat: number; lng: number } | null> {
    if (!this.isLoaded) {
      await this.initialize();
    }

    if (!this.geocoder) {
      throw new Error('Geocoder no está disponible');
    }

    return new Promise((resolve, reject) => {
      this.geocoder!.geocode({ address }, (results, status) => {
        if (status === google.maps.GeocoderStatus.OK && results && results[0]) {
          const location = results[0].geometry.location;
          resolve({
            lat: location.lat(),
            lng: location.lng()
          });
        } else {
          console.error('Error en Geocoding:', status);
          resolve(null);
        }
      });
    });
  }

  /**
   * Calcula la distancia entre dos puntos
   */
  calculateDistance(
    point1: { lat: number; lng: number },
    point2: { lat: number; lng: number }
  ): number {
    const lat1 = point1.lat * Math.PI / 180;
    const lat2 = point2.lat * Math.PI / 180;
    const deltaLat = (point2.lat - point1.lat) * Math.PI / 180;
    const deltaLng = (point2.lng - point1.lng) * Math.PI / 180;

    const a = Math.sin(deltaLat/2) * Math.sin(deltaLat/2) +
            Math.cos(lat1) * Math.cos(lat2) *
            Math.sin(deltaLng/2) * Math.sin(deltaLng/2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    const distance = 6371 * c; // Radio de la Tierra en km

    return Math.round(distance * 1000); // Retornar en metros
  }

  /**
   * Crea un mapa en un elemento del DOM
   */
  async createMap(
    element: HTMLElement,
    center: { lat: number; lng: number },
    zoom: number = 15
  ): Promise<google.maps.Map> {
    if (!this.isLoaded) {
      await this.initialize();
    }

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
  }

  /**
   * Añade un marcador al mapa
   */
  addMarker(
    map: google.maps.Map,
    position: { lat: number; lng: number },
    title?: string,
    draggable: boolean = false
  ): google.maps.Marker {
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
  }
}

// Instancia singleton del servicio
export const googleMapsService = new GoogleMapsService();