import React from 'react';
import { cn } from '../../../lib/utils';

export interface MetricCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode | string;
  color?: 'blue' | 'green' | 'purple' | 'orange' | 'yellow' | 'red';
  description?: string;
  trend?: {
    value: number;
    direction: 'up' | 'down';
  };
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const colorVariants = {
  blue: 'bg-blue-500',
  green: 'bg-green-500',
  purple: 'bg-purple-500',
  orange: 'bg-orange-500',
  yellow: 'bg-yellow-500',
  red: 'bg-red-500',
};

const sizeVariants = {
  sm: {
    card: 'p-4',
    icon: 'w-8 h-8 text-xl',
    title: 'text-xs',
    value: 'text-lg',
  },
  md: {
    card: 'p-6',
    icon: 'w-10 h-10 text-2xl',
    title: 'text-sm',
    value: 'text-2xl',
  },
  lg: {
    card: 'p-8',
    icon: 'w-12 h-12 text-3xl',
    title: 'text-base',
    value: 'text-3xl',
  },
};

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  icon,
  color = 'blue',
  description,
  trend,
  size = 'md',
  className,
}) => {
  const sizeConfig = sizeVariants[size];
  const iconColorClass = colorVariants[color];

  return (
    <div
      className={cn(
        'bg-white rounded-lg shadow border border-gray-200 hover:shadow-md transition-shadow',
        sizeConfig.card,
        className
      )}
    >
      <div className="flex items-center">
        <div
          className={cn(
            'rounded-lg flex items-center justify-center text-white',
            sizeConfig.icon,
            iconColorClass
          )}
        >
          {typeof icon === 'string' ? (
            <span className="filter drop-shadow-sm">{icon}</span>
          ) : (
            icon
          )}
        </div>

        <div className="ml-4 flex-1">
          <p className={cn(
            'font-medium text-gray-500 mb-1',
            sizeConfig.title
          )}>
            {title}
          </p>

          <div className="flex items-baseline space-x-2">
            <p className={cn(
              'font-semibold text-gray-900',
              sizeConfig.value
            )}>
              {typeof value === 'number' ? value.toLocaleString() : value}
            </p>

            {trend && (
              <span className={cn(
                'text-sm font-medium flex items-center',
                trend.direction === 'up' ? 'text-green-600' : 'text-red-600'
              )}>
                <span className="mr-1">
                  {trend.direction === 'up' ? '↗' : '↘'}
                </span>
                {Math.abs(trend.value)}%
              </span>
            )}
          </div>

          {description && (
            <p className="text-xs text-gray-500 mt-1">{description}</p>
          )}
        </div>
      </div>
    </div>
  );
};