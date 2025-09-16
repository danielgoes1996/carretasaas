import React from 'react';
import { useBrandingClasses } from '../../context/BrandingContext';
import { Card } from './Card';

export interface Column<T> {
  key: keyof T;
  title: string;
  render?: (value: any, item: T) => React.ReactNode;
  sortable?: boolean;
  width?: string;
  mobileLabel?: string; // Para el modo móvil
}

export interface TableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  emptyMessage?: string;
  onRowClick?: (item: T) => void;
  className?: string;
}

export function Table<T extends Record<string, any>>({
  data,
  columns,
  loading = false,
  emptyMessage = 'No hay datos para mostrar',
  onRowClick,
  className = ''
}: TableProps<T>) {
  const brandingClasses = useBrandingClasses();

  if (loading) {
    return (
      <div className="animate-pulse">
        <div className="hidden md:block">
          <div className="bg-gray-200 h-12 rounded mb-2"></div>
          {[...Array(5)].map((_, i) => (
            <div key={i} className="bg-gray-100 h-16 rounded mb-2"></div>
          ))}
        </div>
        <div className="md:hidden space-y-4">
          {[...Array(3)].map((_, i) => (
            <Card key={i}>
              <div className="space-y-3">
                <div className="bg-gray-200 h-4 w-3/4 rounded"></div>
                <div className="bg-gray-200 h-4 w-1/2 rounded"></div>
                <div className="bg-gray-200 h-4 w-2/3 rounded"></div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <Card className="text-center py-8">
        <p className="text-gray-500">{emptyMessage}</p>
      </Card>
    );
  }

  return (
    <>
      {/* Vista Desktop - Tabla tradicional */}
      <div className={`hidden md:block overflow-x-auto ${className}`}>
        <table className="min-w-full divide-y divide-gray-200">
          <thead style={brandingClasses.styles.primary}>
            <tr>
              {columns.map((column) => (
                <th
                  key={String(column.key)}
                  className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider"
                  style={{ width: column.width }}
                >
                  {column.title}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {data.map((item, index) => (
              <tr
                key={index}
                className={`hover:bg-gray-50 transition-colors ${
                  onRowClick ? 'cursor-pointer' : ''
                }`}
                onClick={() => onRowClick?.(item)}
              >
                {columns.map((column) => (
                  <td
                    key={String(column.key)}
                    className="px-6 py-4 whitespace-nowrap text-sm"
                    style={brandingClasses.styles.textNeutral}
                  >
                    {column.render
                      ? column.render(item[column.key], item)
                      : String(item[column.key] || '')}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Vista Mobile - Cards */}
      <div className="md:hidden space-y-4">
        {data.map((item, index) => (
          <Card
            key={index}
            hover={!!onRowClick}
            className={onRowClick ? 'cursor-pointer' : ''}
            onClick={() => onRowClick?.(item)}
          >
            <div className="space-y-3">
              {columns.map((column) => {
                const value = item[column.key];
                const displayValue = column.render
                  ? column.render(value, item)
                  : String(value || '');

                return (
                  <div key={String(column.key)} className="flex justify-between items-start">
                    <span
                      className="font-medium text-sm"
                      style={brandingClasses.styles.textNeutral}
                    >
                      {column.mobileLabel || column.title}:
                    </span>
                    <span className="text-sm text-gray-600 text-right flex-1 ml-2">
                      {displayValue}
                    </span>
                  </div>
                );
              })}
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}

// Componente para botones de estado en tablas
export interface StatusBadgeProps {
  status: 'active' | 'inactive' | 'pending' | 'success' | 'danger';
  children: React.ReactNode;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, children }) => {
  const statusClasses = {
    active: 'bg-green-100 text-green-800',
    inactive: 'bg-gray-100 text-gray-800',
    pending: 'bg-yellow-100 text-yellow-800',
    success: 'bg-green-100 text-green-800',
    danger: 'bg-red-100 text-red-800'
  };

  return (
    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${statusClasses[status]}`}>
      {children}
    </span>
  );
};