import React, { useState } from 'react';
import { useBrandingClasses } from '../../context/BrandingContext';
import { Button } from './Button';

export interface NavbarProps {
  logoUrl?: string;
  companyName?: string;
  userName?: string;
  onLogout?: () => void;
  menuItems?: NavItem[];
}

export interface NavItem {
  label: string;
  href?: string;
  onClick?: () => void;
  active?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  logoUrl,
  companyName = 'Carreta SaaS',
  userName,
  onLogout,
  menuItems = []
}) => {
  const brandingClasses = useBrandingClasses();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <nav className="shadow-lg relative z-50" style={brandingClasses.styles.primary}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo y nombre de la empresa */}
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              {logoUrl ? (
                <img
                  className="h-8 w-auto"
                  src={logoUrl}
                  alt={companyName}
                />
              ) : (
                <div className="text-white font-bold text-xl">
                  {companyName}
                </div>
              )}
            </div>

            {/* Menu desktop */}
            <div className="hidden md:ml-8 md:flex md:space-x-8">
              {menuItems.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  onClick={item.onClick}
                  className={`inline-flex items-center px-1 pt-1 text-sm font-medium transition-colors duration-200 ${
                    item.active
                      ? 'text-white border-b-2'
                      : 'text-white/80 hover:text-white'
                  }`}
                  style={item.active ? { borderColor: brandingClasses.styles.secondary.backgroundColor } : {}}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* Botones del usuario */}
          <div className="hidden md:flex md:items-center md:space-x-4">
            {userName && (
              <span className="text-white/90 text-sm">
                Hola, {userName}
              </span>
            )}
            {onLogout && (
              <Button
                variant="outline"
                size="sm"
                onClick={onLogout}
                className="text-white border-white hover:bg-white/10"
              >
                Cerrar Sesión
              </Button>
            )}
          </div>

          {/* Botón hamburguesa móvil */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMobileMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
              aria-expanded="false"
            >
              <span className="sr-only">Abrir menú principal</span>
              {!mobileMenuOpen ? (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Menú móvil */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 shadow-lg" style={brandingClasses.styles.primary}>
          <div className="px-2 pt-2 pb-3 space-y-1">
            {menuItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                onClick={(e) => {
                  item.onClick?.();
                  setMobileMenuOpen(false);
                }}
                className={`block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                  item.active
                    ? 'text-white'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
                style={item.active ? { backgroundColor: brandingClasses.styles.secondary.backgroundColor } : {}}
              >
                {item.label}
              </a>
            ))}

            {/* Usuario y logout en móvil */}
            {userName && (
              <div className="px-3 py-2 text-white/90 text-sm border-t border-white/20 mt-4 pt-4">
                Hola, {userName}
              </div>
            )}
            {onLogout && (
              <div className="px-3 py-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    onLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="text-white border-white hover:bg-white/10 w-full"
                  fullWidth
                >
                  Cerrar Sesión
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};