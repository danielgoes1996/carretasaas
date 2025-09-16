import React from 'react';
import { useBrandingClasses } from '../../context/BrandingContext';

export interface SidebarItem {
  label: string;
  href?: string;
  onClick?: () => void;
  icon?: React.ReactNode;
  active?: boolean;
  badge?: string | number;
}

export interface SidebarProps {
  items: SidebarItem[];
  className?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({
  items,
  className = ''
}) => {
  const brandingClasses = useBrandingClasses();

  return (
    <div className={`hidden md:flex md:flex-shrink-0 ${className}`}>
      <div className="flex flex-col w-64">
        <div className="flex flex-col flex-grow pt-5 pb-4 overflow-y-auto border-r border-gray-200" style={brandingClasses.styles.background}>
          <nav className="mt-5 flex-1 px-2 space-y-1">
            {items.map((item, index) => {
              const baseClasses = `
                group flex items-center px-2 py-2 text-sm font-medium rounded-md
                transition-all duration-200 cursor-pointer
                hover:bg-gray-50
              `;

              const activeClasses = item.active
                ? 'text-white'
                : 'text-gray-600 hover:text-gray-900';

              const combinedClasses = `${baseClasses} ${activeClasses}`;

              const activeStyle = item.active
                ? brandingClasses.styles.secondary
                : {};

              return (
                <a
                  key={index}
                  href={item.href}
                  onClick={item.onClick}
                  className={combinedClasses}
                  style={activeStyle}
                >
                  {item.icon && (
                    <div className="mr-3 flex-shrink-0 h-5 w-5">
                      {item.icon}
                    </div>
                  )}

                  <span className="flex-1">
                    {item.label}
                  </span>

                  {item.badge && (
                    <span
                      className="ml-3 inline-block py-0.5 px-2 text-xs font-medium rounded-full"
                      style={{
                        backgroundColor: brandingClasses.styles.primary.backgroundColor,
                        color: 'white'
                      }}
                    >
                      {item.badge}
                    </span>
                  )}
                </a>
              );
            })}
          </nav>
        </div>
      </div>
    </div>
  );
};

// Componente SidebarMobile para vista móvil
export interface SidebarMobileProps {
  items: SidebarItem[];
  isOpen: boolean;
  onClose: () => void;
}

export const SidebarMobile: React.FC<SidebarMobileProps> = ({
  items,
  isOpen,
  onClose
}) => {
  const brandingClasses = useBrandingClasses();

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
        onClick={onClose}
      />

      {/* Sidebar */}
      <div className="fixed inset-y-0 left-0 flex flex-col w-64 bg-white shadow-xl z-50 md:hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
          <h2 className="text-lg font-semibold" style={brandingClasses.styles.textNeutral}>
            Menú
          </h2>
          <button
            onClick={onClose}
            className="p-1 rounded-md hover:bg-gray-100"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
          {items.map((item, index) => {
            const baseClasses = `
              group flex items-center px-2 py-2 text-base font-medium rounded-md
              transition-all duration-200 cursor-pointer
              hover:bg-gray-50
            `;

            const activeClasses = item.active
              ? 'text-white'
              : 'text-gray-600 hover:text-gray-900';

            const combinedClasses = `${baseClasses} ${activeClasses}`;

            const activeStyle = item.active
              ? brandingClasses.styles.secondary
              : {};

            return (
              <a
                key={index}
                href={item.href}
                onClick={(e) => {
                  item.onClick?.();
                  onClose();
                }}
                className={combinedClasses}
                style={activeStyle}
              >
                {item.icon && (
                  <div className="mr-3 flex-shrink-0 h-6 w-6">
                    {item.icon}
                  </div>
                )}

                <span className="flex-1">
                  {item.label}
                </span>

                {item.badge && (
                  <span
                    className="ml-3 inline-block py-0.5 px-2 text-xs font-medium rounded-full"
                    style={{
                      backgroundColor: brandingClasses.styles.primary.backgroundColor,
                      color: 'white'
                    }}
                  >
                    {item.badge}
                  </span>
                )}
              </a>
            );
          })}
        </nav>
      </div>
    </>
  );
};