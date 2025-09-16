import React from 'react';
import { useBrandingClasses } from '../../context/BrandingContext';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  fullWidth?: boolean;
  icon?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  fullWidth = true,
  icon,
  disabled,
  className = '',
  id,
  ...props
}) => {
  const brandingClasses = useBrandingClasses();
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;

  const baseInputClasses = `
    block px-3 py-2 border rounded-lg shadow-sm
    placeholder-gray-400
    focus:outline-none focus:ring-2 focus:ring-offset-2
    disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-not-allowed
    transition-colors duration-200
    ${fullWidth ? 'w-full' : ''}
  `;

  const inputClasses = error
    ? `${baseInputClasses} border-red-300 text-red-900 focus:border-red-500 focus:ring-red-500`
    : `${baseInputClasses} border-gray-300 focus:border-transparent`;

  const focusRingStyle = error
    ? {}
    : { '--tw-ring-color': brandingClasses.styles.primary.backgroundColor };

  return (
    <div className={`${fullWidth ? 'w-full' : ''}`}>
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-gray-700 mb-1"
          style={brandingClasses.styles.textNeutral}
        >
          {label}
        </label>
      )}

      <div className="relative">
        {icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <div className="h-5 w-5 text-gray-400">
              {icon}
            </div>
          </div>
        )}

        <input
          id={inputId}
          className={`${inputClasses} ${icon ? 'pl-10' : ''} ${className}`}
          style={!error ? focusRingStyle : undefined}
          disabled={disabled}
          {...props}
        />
      </div>

      {error && (
        <p className="mt-1 text-sm text-red-600" role="alert">
          {error}
        </p>
      )}

      {helperText && !error && (
        <p className="mt-1 text-sm text-gray-500">
          {helperText}
        </p>
      )}
    </div>
  );
};