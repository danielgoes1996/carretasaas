import React from 'react';
import { usePuntosVenta } from '../../context/PuntosVentaContext';

interface MetricaCardProps {
  titulo: string;
  valor: number;
  icono: string;
  color: 'blue' | 'green' | 'purple' | 'orange';
  descripcion?: string;
}

function MetricaCard({ titulo, valor, icono, color, descripcion }: MetricaCardProps) {
  const colorClasses = {
    blue: {
      bg: 'bg-blue-50 border-blue-200',
      text: 'text-blue-900',
      accent: 'text-blue-600',
      gradient: 'from-blue-600 to-blue-700',
    },
    green: {
      bg: 'bg-green-50 border-green-200',
      text: 'text-green-900',
      accent: 'text-green-600',
      gradient: 'from-green-600 to-green-700',
    },
    purple: {
      bg: 'bg-purple-50 border-purple-200',
      text: 'text-purple-900',
      accent: 'text-purple-600',
      gradient: 'from-purple-600 to-purple-700',
    },
    orange: {
      bg: 'bg-orange-50 border-orange-200',
      text: 'text-orange-900',
      accent: 'text-orange-600',
      gradient: 'from-orange-600 to-orange-700',
    },
  };

  const colors = colorClasses[color];

  return (
    <div className={`card border ${colors.bg} hover:shadow-lg transition-all duration-200 transform hover:-translate-y-1`}>
      <div className="flex items-center justify-between">
        <div>
          <p className={`text-sm font-medium ${colors.text} opacity-80`}>
            {titulo}
          </p>
          <div className="flex items-baseline mt-1">
            <p className={`text-3xl font-bold ${colors.text}`}>
              {valor.toLocaleString()}
            </p>
            {descripcion && (
              <p className={`ml-2 text-sm ${colors.accent}`}>
                {descripcion}
              </p>
            )}
          </div>
        </div>
        <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${colors.gradient} flex items-center justify-center text-white text-xl shadow-lg`}>
          {icono}
        </div>
      </div>
    </div>
  );
}

export default function DashboardMetricas() {
  const { state } = usePuntosVenta();
  const { metricas, cargando } = state;

  if (cargando) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="card animate-pulse">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
                <div className="h-8 bg-gray-300 rounded w-1/2"></div>
              </div>
              <div className="w-12 h-12 bg-gray-300 rounded-full"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <MetricaCard
        titulo="Total Tiendas"
        valor={metricas.totalTiendas}
        icono="🏪"
        color="blue"
        descripcion="registradas"
      />

      <MetricaCard
        titulo="Activas"
        valor={metricas.activas}
        icono="✅"
        color="green"
        descripcion="operando"
      />

      <MetricaCard
        titulo="Consignación"
        valor={metricas.consignacion}
        icono="📦"
        color="purple"
        descripcion="tiendas"
      />

      <MetricaCard
        titulo="Contado"
        valor={metricas.contado}
        icono="💰"
        color="orange"
        descripción="tiendas"
      />
    </div>
  );
}