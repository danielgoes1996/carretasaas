import React from 'react';
import { cn } from '../../../lib/utils';

export interface FormFieldProps {
  label: string;
  children: React.ReactNode;
  error?: string;
  helper?: string;
  required?: boolean;
  className?: string;
  id?: string;
}

export const FormField: React.FC<FormFieldProps> = ({
  label,
  children,
  error,
  helper,
  required = false,
  className,
  id,
}) => {
  const fieldId = id || `field-${Math.random().toString(36).substr(2, 9)}`;
  const hasError = Boolean(error);

  return (
    <div className={cn('space-y-2', className)}>
      <label
        htmlFor={fieldId}
        className={cn(
          'block text-body-md font-medium',
          hasError ? 'text-semantic-error' : 'text-gray-700'
        )}
      >
        {label}
        {required && (
          <span className="text-semantic-error ml-1" aria-label="required">
            *
          </span>
        )}
      </label>

      <div className="relative">
        {React.cloneElement(children as React.ReactElement, {
          id: fieldId,
          'aria-invalid': hasError,
          'aria-describedby': error ? `${fieldId}-error` : helper ? `${fieldId}-helper` : undefined,
          className: cn(
            'w-full px-3 py-2 border rounded-lg text-body-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1',
            hasError
              ? 'border-semantic-error focus:ring-red-500 focus:border-semantic-error'
              : 'border-gray-300 focus:ring-brand-primary focus:border-brand-primary hover:border-gray-400',
            (children as React.ReactElement).props?.className
          ),
        })}

        {hasError && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <svg
              className="h-5 w-5 text-semantic-error"
              fill="currentColor"
              viewBox="0 0 20 20"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        )}
      </div>

      {error && (
        <p
          id={`${fieldId}-error`}
          className="text-body-sm text-semantic-error flex items-center mt-1"
          role="alert"
        >
          <svg
            className="h-4 w-4 mr-1.5 flex-shrink-0"
            fill="currentColor"
            viewBox="0 0 20 20"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
              clipRule="evenodd"
            />
          </svg>
          {error}
        </p>
      )}

      {!error && helper && (
        <p
          id={`${fieldId}-helper`}
          className="text-body-sm text-gray-500 mt-1"
        >
          {helper}
        </p>
      )}
    </div>
  );
};