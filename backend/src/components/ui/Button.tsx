import React from 'react';
import { useBrandingClasses } from '../../context/BrandingContext';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  loading?: boolean;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  disabled,
  children,
  className = '',
  ...props
}) => {
  const brandingClasses = useBrandingClasses();

  const baseClasses = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

  const variantClasses = {
    primary: `text-white hover:opacity-90 focus:ring-offset-2`,
    secondary: `text-white hover:opacity-90 focus:ring-offset-2`,
    outline: `border-2 bg-transparent hover:bg-opacity-10`,
    danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500'
  };

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg'
  };

  const widthClasses = fullWidth ? 'w-full sm:w-auto' : '';

  // Aplicar colores dinámicos basados en branding
  const getVariantStyle = () => {
    switch (variant) {
      case 'primary':
        return brandingClasses.styles.primary;
      case 'secondary':
        return brandingClasses.styles.secondary;
      case 'outline':
        return {
          borderColor: brandingClasses.styles.primary.backgroundColor,
          color: brandingClasses.styles.primary.backgroundColor,
        };
      case 'danger':
        return {}; // Usa las clases de Tailwind
      default:
        return brandingClasses.styles.primary;
    }
  };

  const combinedClasses = [
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    widthClasses,
    className
  ].filter(Boolean).join(' ');

  const dynamicStyle = getVariantStyle();

  return (
    <button
      className={combinedClasses}
      style={dynamicStyle}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <svg
          className="animate-spin -ml-1 mr-2 h-4 w-4"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          ></circle>
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          ></path>
        </svg>
      )}
      {children}
    </button>
  );
};