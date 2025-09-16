import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { Button, Card, CardHeader, CardContent, Table, Input, Modal } from '../components/ui';
import { apiService } from '../services/backend-api';
import type { Cliente } from '../types';

// Tipos locales
interface Column<T> {
  header: string;
  accessor: keyof T | string;
  render?: (value: any, row: T) => React.ReactNode;
}

// Componente StatusBadge simple
const StatusBadge: React.FC<{ status: string; children: React.ReactNode }> = ({ status, children }) => (
  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
    status === 'activo' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
  }`}>
    {children}
  </span>
);

// Datos mock para desarrollo
const mockClientes: Cliente[] = [
  {
    id: '1',
    nombre: 'Tienda Centro',
    direccion: 'Av. Reforma 123, Centro',
    telefono: '+52555123456',
    tipo: 'Retail',
    lat: 19.4326,
    lng: -99.1332,
    activo: true,
    empresaId: '1',
    fechaAlta: '2024-01-15T10:30:00Z'
  },
  {
    id: '2',
    nombre: 'Supermercado Norte',
    direccion: 'Calle Norte 456, Zona Norte',
    telefono: '+52555654321',
    tipo: 'Supermercado',
    lat: 19.5000,
    lng: -99.1500,
    activo: true,
    empresaId: '1',
    fechaAlta: '2024-02-20T14:15:00Z'
  },
  {
    id: '3',
    nombre: 'Farmacia Sur',
    direccion: 'Av. Sur 789, Colonia Sur',
    telefono: '+52555789012',
    tipo: 'Farmacia',
    lat: 19.3500,
    lng: -99.1200,
    activo: false,
    empresaId: '1',
    fechaAlta: '2024-03-10T09:45:00Z'
  },
  {
    id: '4',
    nombre: 'Cafetería Plaza',
    direccion: 'Plaza Principal 101, Centro',
    telefono: '+52555234567',
    tipo: 'Restaurante',
    lat: 19.4300,
    lng: -99.1300,
    activo: true,
    empresaId: '1',
    fechaAlta: '2024-03-25T16:20:00Z'
  }
];

export const Clientes: React.FC = () => {
  const [clientes, setClientes] = useState<Cliente[]>(mockClientes);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [selectedCliente, setSelectedCliente] = useState<Cliente | null>(null);

  // Datos del usuario para el layout
  const userData = JSON.parse(localStorage.getItem('carreta-user') || '{}');
  const empresaData = JSON.parse(localStorage.getItem('carreta-empresa') || '{}');

  // Filtrar clientes por búsqueda
  const filteredClientes = clientes.filter(cliente =>
    cliente.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cliente.direccion.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cliente.tipo?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Columnas de la tabla
  const columns: Column<Cliente>[] = [
    {
      key: 'nombre',
      title: 'Nombre',
      mobileLabel: 'Cliente',
      render: (value: string, cliente: Cliente) => (
        <div>
          <div className="font-medium text-gray-900">{value}</div>
          <div className="text-sm text-gray-500">{cliente.tipo}</div>
        </div>
      )
    },
    {
      key: 'direccion',
      title: 'Dirección',
      mobileLabel: 'Dirección'
    },
    {
      key: 'telefono',
      title: 'Teléfono',
      mobileLabel: 'Teléfono',
      render: (value: string) => value || 'No especificado'
    },
    {
      key: 'activo',
      title: 'Estado',
      mobileLabel: 'Estado',
      render: (value: boolean) => (
        <StatusBadge status={value ? 'active' : 'inactive'}>
          {value ? 'Activo' : 'Inactivo'}
        </StatusBadge>
      )
    },
    {
      key: 'fechaAlta',
      title: 'Fecha de Alta',
      mobileLabel: 'Fecha',
      render: (value: string) => {
        const date = new Date(value);
        return date.toLocaleDateString('es-ES');
      }
    }
  ];

  const handleClienteClick = (cliente: Cliente) => {
    setSelectedCliente(cliente);
    setShowModal(true);
  };

  const handleLogout = () => {
    // Limpiar datos de sesión
    localStorage.removeItem('carreta-token');
    localStorage.removeItem('carreta-user');
    localStorage.removeItem('carreta-empresa');
    localStorage.removeItem('carreta-branding');

    // Recargar la página para volver al login
    window.location.reload();
  };

  // Simular carga de datos
  useEffect(() => {
    setLoading(true);
    // Simular API call
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, []);

  return (
    <DashboardLayout
      userName={userData.nombre}
      companyName={empresaData.nombre}
      onLogout={handleLogout}
    >
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Clientes</h1>
          <p className="mt-1 text-sm text-gray-500">
            Gestiona todos los puntos de venta de tu empresa
          </p>
        </div>

        {/* Acciones principales */}
        <Card>
          <CardContent className="py-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
              {/* Búsqueda */}
              <div className="w-full sm:w-96">
                <Input
                  placeholder="Buscar clientes por nombre, dirección o tipo..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  icon={
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  }
                />
              </div>

              {/* Botones de acción */}
              <div className="flex space-x-2 w-full sm:w-auto">
                <Button variant="outline" className="flex-1 sm:flex-none">
                  <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Exportar
                </Button>
                <Button className="flex-1 sm:flex-none">
                  <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  Nuevo Cliente
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Estadísticas rápidas */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="p-4">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Total Clientes</p>
                <p className="text-2xl font-semibold text-gray-900">{clientes.length}</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Activos</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {clientes.filter(c => c.activo).length}
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.464 0L4.35 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Inactivos</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {clientes.filter(c => !c.activo).length}
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                  </svg>
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Este Mes</p>
                <p className="text-2xl font-semibold text-gray-900">2</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Tabla de clientes */}
        <Card>
          <CardHeader
            title="Lista de Clientes"
            subtitle={`${filteredClientes.length} cliente${filteredClientes.length !== 1 ? 's' : ''} encontrado${filteredClientes.length !== 1 ? 's' : ''}`}
          />
          <CardContent>
            <Table
              data={filteredClientes}
              columns={columns}
              loading={loading}
              emptyMessage="No se encontraron clientes"
              onRowClick={handleClienteClick}
            />
          </CardContent>
        </Card>

        {/* Modal de detalles del cliente */}
        <Modal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          title="Detalles del Cliente"
          size="lg"
        >
          {selectedCliente && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Nombre</label>
                  <p className="mt-1 text-sm text-gray-900">{selectedCliente.nombre}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Tipo</label>
                  <p className="mt-1 text-sm text-gray-900">{selectedCliente.tipo || 'No especificado'}</p>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700">Dirección</label>
                  <p className="mt-1 text-sm text-gray-900">{selectedCliente.direccion}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Teléfono</label>
                  <p className="mt-1 text-sm text-gray-900">{selectedCliente.telefono || 'No especificado'}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Estado</label>
                  <div className="mt-1">
                    <StatusBadge status={selectedCliente.activo ? 'active' : 'inactive'}>
                      {selectedCliente.activo ? 'Activo' : 'Inactivo'}
                    </StatusBadge>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Fecha de Alta</label>
                  <p className="mt-1 text-sm text-gray-900">
                    {new Date(selectedCliente.fechaAlta).toLocaleDateString('es-ES', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-4">
                <Button variant="outline" onClick={() => setShowModal(false)}>
                  Cerrar
                </Button>
                <Button variant="secondary">
                  Editar
                </Button>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </DashboardLayout>
  );
};