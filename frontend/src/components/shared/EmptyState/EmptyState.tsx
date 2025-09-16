import React from 'react';
import { cn } from '../../../lib/utils';
import { Button } from '../../ui/button';

export interface EmptyStateProps {
  icon: React.ReactNode | string;
  title: string;
  description: string;
  action?: {
    text: string;
    onClick: () => void;
    variant?: 'default' | 'outline' | 'destructive' | 'secondary' | 'ghost' | 'link';
  };
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeVariants = {
  sm: {
    container: 'py-8',
    iconWrapper: 'h-16 w-16 mb-4',
    icon: 'text-2xl',
    title: 'text-lg',
    description: 'text-sm',
  },
  md: {
    container: 'py-16',
    iconWrapper: 'h-24 w-24 mb-6',
    icon: 'text-4xl',
    title: 'text-xl',
    description: 'text-base',
  },
  lg: {
    container: 'py-24',
    iconWrapper: 'h-32 w-32 mb-8',
    icon: 'text-6xl',
    title: 'text-2xl',
    description: 'text-lg',
  },
};

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  action,
  size = 'md',
  className,
}) => {
  const sizeConfig = sizeVariants[size];

  return (
    <div className={cn(
      'text-center',
      sizeConfig.container,
      className
    )}>
      <div className={cn(
        'mx-auto bg-gray-100 rounded-full flex items-center justify-center',
        sizeConfig.iconWrapper
      )}>
        {typeof icon === 'string' ? (
          <span className={cn('text-gray-400', sizeConfig.icon)}>
            {icon}
          </span>
        ) : (
          <div className={cn('text-gray-400', sizeConfig.icon)}>
            {icon}
          </div>
        )}
      </div>

      <h3 className={cn(
        'font-semibold text-gray-900 mb-2',
        sizeConfig.title
      )}>
        {title}
      </h3>

      <p className={cn(
        'text-gray-600 max-w-md mx-auto',
        sizeConfig.description,
        action ? 'mb-8' : ''
      )}>
        {description}
      </p>

      {action && (
        <Button
          onClick={action.onClick}
          variant={action.variant || 'default'}
          size={size === 'md' ? 'default' : size}
        >
          {action.text}
        </Button>
      )}
    </div>
  );
};