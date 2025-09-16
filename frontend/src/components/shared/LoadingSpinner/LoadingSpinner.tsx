import React from 'react';
import { cn } from '../../../lib/utils';

export interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  color?: 'primary' | 'white' | 'gray';
  className?: string;
  text?: string;
}

const sizeVariants = {
  sm: 'h-4 w-4 border-2',
  md: 'h-6 w-6 border-2',
  lg: 'h-8 w-8 border-2',
  xl: 'h-12 w-12 border-4',
};

const colorVariants = {
  primary: 'border-green-600 border-t-transparent',
  white: 'border-white border-t-transparent',
  gray: 'border-gray-400 border-t-transparent',
};

const textSizeVariants = {
  sm: 'text-xs',
  md: 'text-sm',
  lg: 'text-base',
  xl: 'text-lg',
};

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'md',
  color = 'primary',
  className,
  text,
}) => {
  const spinner = (
    <div
      className={cn(
        'animate-spin rounded-full',
        sizeVariants[size],
        colorVariants[color],
        className
      )}
    />
  );

  if (text) {
    return (
      <div className="flex items-center space-x-3">
        {spinner}
        <span className={cn('text-gray-600', textSizeVariants[size])}>
          {text}
        </span>
      </div>
    );
  }

  return spinner;
};