import React, { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import {
  Search,
  Filter,
  Eye,
  Edit3,
  Trash2,
  Store,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Package,
  User,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { cn } from '@/lib/utils'

interface Cliente {
  id: string
  nombre: string
  encargado: string
  telefono: string
  email?: string
  direccion: string
  modalidad: 'Consignación' | 'Contado'
  inventarioObjetivo: number
  estado: boolean
  ultimaVisita?: Date
  proximaVisita?: Date
  fotoUrl?: string
  lat?: number
  lng?: number
  createdAt: Date
  updatedAt: Date
}

interface ClientesTableProps {
  clientes: Cliente[]
  onEdit: (cliente: Cliente) => void
  onDelete: (clienteId: string) => void
  onView: (cliente: Cliente) => void
  isLoading?: boolean
}

const ITEMS_PER_PAGE = 10

const ClientesTable: React.FC<ClientesTableProps> = ({
  clientes,
  onEdit,
  onDelete,
  onView,
  isLoading = false
}) => {
  // Estados para filtros y búsqueda
  const [searchTerm, setSearchTerm] = useState('')
  const [estadoFilter, setEstadoFilter] = useState<string>('todos')
  const [modalidadFilter, setModalidadFilter] = useState<string>('todos')
  const [ciudadFilter, setCiudadFilter] = useState<string>('todos')
  const [currentPage, setCurrentPage] = useState(1)

  // Extraer ciudades únicas de las direcciones
  const ciudadesUnicas = useMemo(() => {
    const ciudades = clientes.map(cliente => {
      const direccionParts = cliente.direccion.split(',')
      return direccionParts[direccionParts.length - 2]?.trim() || 'Sin ciudad'
    })
    return Array.from(new Set(ciudades)).sort()
  }, [clientes])

  // Filtrar y buscar clientes
  const clientesFiltrados = useMemo(() => {
    return clientes.filter(cliente => {
      const matchesSearch = searchTerm === '' ||
        cliente.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cliente.encargado.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cliente.direccion.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesEstado = estadoFilter === 'todos' ||
        (estadoFilter === 'activo' && cliente.estado) ||
        (estadoFilter === 'inactivo' && !cliente.estado)

      const matchesModalidad = modalidadFilter === 'todos' ||
        cliente.modalidad === modalidadFilter

      const clienteCiudad = cliente.direccion.split(',')[cliente.direccion.split(',').length - 2]?.trim() || 'Sin ciudad'
      const matchesCiudad = ciudadFilter === 'todos' || clienteCiudad === ciudadFilter

      return matchesSearch && matchesEstado && matchesModalidad && matchesCiudad
    })
  }, [clientes, searchTerm, estadoFilter, modalidadFilter, ciudadFilter])

  // Paginación
  const totalPages = Math.ceil(clientesFiltrados.length / ITEMS_PER_PAGE)
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const clientesPaginados = clientesFiltrados.slice(startIndex, startIndex + ITEMS_PER_PAGE)

  // Función para extraer ciudad de la dirección
  const extraerCiudad = (direccion: string): string => {
    const parts = direccion.split(',')
    return parts[parts.length - 2]?.trim() || 'Sin ciudad'
  }

  // Reset página al cambiar filtros
  React.useEffect(() => {
    setCurrentPage(1)
  }, [searchTerm, estadoFilter, modalidadFilter, ciudadFilter])

  const handleDeleteWithConfirm = (clienteId: string, nombreCliente: string) => {
    if (window.confirm(`¿Estás seguro de que quieres eliminar el cliente "${nombreCliente}"?`)) {
      onDelete(clienteId)
    }
  }

  if (isLoading) {
    return (
      <Card className="w-full rounded-2xl shadow-md">
        <CardContent className="p-6">
          <div className="flex items-center justify-center h-40">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <span className="ml-3 text-gray-600">Cargando clientes...</span>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Filtros y búsqueda */}
      <Card className="rounded-2xl shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            <Filter className="h-5 w-5 text-blue-600" />
            Filtros y búsqueda
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Barra de búsqueda */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Buscar por nombre, encargado o dirección..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 h-12 rounded-2xl text-base"
            />
          </div>

          {/* Filtros en grid responsivo */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Estado</label>
              <Select value={estadoFilter} onValueChange={setEstadoFilter}>
                <SelectTrigger className="h-12 rounded-2xl">
                  <SelectValue placeholder="Todos los estados" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos los estados</SelectItem>
                  <SelectItem value="activo">Activos</SelectItem>
                  <SelectItem value="inactivo">Inactivos</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Modalidad</label>
              <Select value={modalidadFilter} onValueChange={setModalidadFilter}>
                <SelectTrigger className="h-12 rounded-2xl">
                  <SelectValue placeholder="Todas las modalidades" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todas las modalidades</SelectItem>
                  <SelectItem value="Consignación">Consignación</SelectItem>
                  <SelectItem value="Contado">Contado</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Ciudad</label>
              <Select value={ciudadFilter} onValueChange={setCiudadFilter}>
                <SelectTrigger className="h-12 rounded-2xl">
                  <SelectValue placeholder="Todas las ciudades" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todas las ciudades</SelectItem>
                  {ciudadesUnicas.map(ciudad => (
                    <SelectItem key={ciudad} value={ciudad}>{ciudad}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabla/Cards responsivas */}
      <Card className="rounded-2xl shadow-md">
        <CardHeader>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <CardTitle className="text-xl">
              Clientes ({clientesFiltrados.length})
            </CardTitle>
            <div className="text-sm text-gray-600">
              Página {currentPage} de {totalPages || 1}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {clientesPaginados.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-40 text-gray-500">
              <Store className="h-12 w-12 mb-4 text-gray-300" />
              <p className="text-lg font-medium">No se encontraron clientes</p>
              <p className="text-sm">Prueba ajustando los filtros de búsqueda</p>
            </div>
          ) : (
            <>
              {/* Vista desktop - Tabla */}
              <div className="hidden lg:block">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Cliente</TableHead>
                      <TableHead>Contacto</TableHead>
                      <TableHead>Ubicación</TableHead>
                      <TableHead>Negocio</TableHead>
                      <TableHead>Visitas</TableHead>
                      <TableHead>Estado</TableHead>
                      <TableHead className="text-center">Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <AnimatePresence>
                      {clientesPaginados.map((cliente, index) => (
                        <motion.tr
                          key={cliente.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -20 }}
                          transition={{ delay: index * 0.1 }}
                          className="hover:bg-gray-50 transition-colors"
                        >
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <Avatar className="h-10 w-10">
                                <AvatarImage src={cliente.fotoUrl} alt={cliente.nombre} />
                                <AvatarFallback className="bg-gradient-to-br from-blue-500 to-cyan-500 text-white">
                                  {cliente.nombre.charAt(0)}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="font-medium text-gray-900">{cliente.nombre}</p>
                                <p className="text-sm text-gray-500">{cliente.encargado}</p>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              <div className="flex items-center gap-2 text-sm">
                                <Phone className="h-3 w-3 text-gray-400" />
                                {cliente.telefono}
                              </div>
                              {cliente.email && (
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                  <Mail className="h-3 w-3 text-gray-400" />
                                  {cliente.email}
                                </div>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-start gap-2">
                              <MapPin className="h-4 w-4 text-gray-400 mt-0.5" />
                              <div className="text-sm">
                                <p className="font-medium">{extraerCiudad(cliente.direccion)}</p>
                                <p className="text-gray-600 truncate max-w-[200px]">
                                  {cliente.direccion}
                                </p>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-2">
                              <Badge
                                variant={cliente.modalidad === 'Consignación' ? 'default' : 'secondary'}
                                className="text-xs"
                              >
                                {cliente.modalidad}
                              </Badge>
                              <div className="flex items-center gap-1 text-sm text-gray-600">
                                <Package className="h-3 w-3" />
                                {cliente.inventarioObjetivo} productos
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1 text-xs">
                              {cliente.ultimaVisita && (
                                <div className="text-gray-600">
                                  <span className="font-medium">Última:</span><br />
                                  {format(cliente.ultimaVisita, 'dd/MM/yyyy', { locale: es })}
                                </div>
                              )}
                              {cliente.proximaVisita && (
                                <div className="text-blue-600">
                                  <span className="font-medium">Próxima:</span><br />
                                  {format(cliente.proximaVisita, 'dd/MM/yyyy', { locale: es })}
                                </div>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant={cliente.estado ? 'default' : 'secondary'}>
                              {cliente.estado ? 'Activo' : 'Inactivo'}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center justify-center">
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" className="h-8 w-8 p-0">
                                    <MoreHorizontal className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem onClick={() => onView(cliente)}>
                                    <Eye className="mr-2 h-4 w-4" />
                                    Ver detalles
                                  </DropdownMenuItem>
                                  <DropdownMenuItem onClick={() => onEdit(cliente)}>
                                    <Edit3 className="mr-2 h-4 w-4" />
                                    Editar
                                  </DropdownMenuItem>
                                  <DropdownMenuItem
                                    onClick={() => handleDeleteWithConfirm(cliente.id, cliente.nombre)}
                                    className="text-red-600"
                                  >
                                    <Trash2 className="mr-2 h-4 w-4" />
                                    Eliminar
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </div>
                          </TableCell>
                        </motion.tr>
                      ))}
                    </AnimatePresence>
                  </TableBody>
                </Table>
              </div>

              {/* Vista mobile - Cards */}
              <div className="lg:hidden space-y-4">
                <AnimatePresence>
                  {clientesPaginados.map((cliente, index) => (
                    <motion.div
                      key={cliente.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card className="rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <Avatar className="h-12 w-12">
                                <AvatarImage src={cliente.fotoUrl} alt={cliente.nombre} />
                                <AvatarFallback className="bg-gradient-to-br from-blue-500 to-cyan-500 text-white">
                                  {cliente.nombre.charAt(0)}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <h3 className="font-semibold text-gray-900">{cliente.nombre}</h3>
                                <p className="text-sm text-gray-600 flex items-center gap-1">
                                  <User className="h-3 w-3" />
                                  {cliente.encargado}
                                </p>
                              </div>
                            </div>
                            <Badge variant={cliente.estado ? 'default' : 'secondary'}>
                              {cliente.estado ? 'Activo' : 'Inactivo'}
                            </Badge>
                          </div>

                          <div className="space-y-2 mb-4">
                            <div className="flex items-center gap-2 text-sm">
                              <Phone className="h-4 w-4 text-gray-400" />
                              <span>{cliente.telefono}</span>
                            </div>
                            {cliente.email && (
                              <div className="flex items-center gap-2 text-sm">
                                <Mail className="h-4 w-4 text-gray-400" />
                                <span className="truncate">{cliente.email}</span>
                              </div>
                            )}
                            <div className="flex items-start gap-2 text-sm">
                              <MapPin className="h-4 w-4 text-gray-400 mt-0.5" />
                              <span className="text-gray-600">{cliente.direccion}</span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                              <Badge
                                variant={cliente.modalidad === 'Consignación' ? 'default' : 'secondary'}
                                className="text-xs"
                              >
                                {cliente.modalidad}
                              </Badge>
                              <div className="flex items-center gap-1 text-sm text-gray-600">
                                <Package className="h-3 w-3" />
                                {cliente.inventarioObjetivo}
                              </div>
                            </div>
                          </div>

                          {(cliente.ultimaVisita || cliente.proximaVisita) && (
                            <div className="border-t pt-3 mb-4">
                              <div className="grid grid-cols-2 gap-2 text-xs">
                                {cliente.ultimaVisita && (
                                  <div>
                                    <span className="font-medium text-gray-700">Última visita:</span>
                                    <p className="text-gray-600">
                                      {format(cliente.ultimaVisita, 'dd/MM/yyyy', { locale: es })}
                                    </p>
                                  </div>
                                )}
                                {cliente.proximaVisita && (
                                  <div>
                                    <span className="font-medium text-blue-700">Próxima visita:</span>
                                    <p className="text-blue-600">
                                      {format(cliente.proximaVisita, 'dd/MM/yyyy', { locale: es })}
                                    </p>
                                  </div>
                                )}
                              </div>
                            </div>
                          )}

                          <div className="flex justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => onView(cliente)}
                              className="h-8"
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => onEdit(cliente)}
                              className="h-8"
                            >
                              <Edit3 className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeleteWithConfirm(cliente.id, cliente.nombre)}
                              className="h-8 text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Paginación */}
              {totalPages > 1 && (
                <div className="flex items-center justify-between pt-4 border-t">
                  <div className="text-sm text-gray-600">
                    Mostrando {startIndex + 1} a {Math.min(startIndex + ITEMS_PER_PAGE, clientesFiltrados.length)} de {clientesFiltrados.length} clientes
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                      disabled={currentPage === 1}
                      className="h-8"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      Anterior
                    </Button>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                        const page = i + 1
                        return (
                          <Button
                            key={page}
                            variant={currentPage === page ? 'default' : 'ghost'}
                            size="sm"
                            onClick={() => setCurrentPage(page)}
                            className="h-8 w-8"
                          >
                            {page}
                          </Button>
                        )
                      })}
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                      disabled={currentPage === totalPages}
                      className="h-8"
                    >
                      Siguiente
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export default ClientesTable