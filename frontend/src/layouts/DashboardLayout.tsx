import React, { useState } from 'react';
import { Navbar, Sidebar, SidebarMobile, type NavItem, type SidebarItem } from '../components/ui';
import { useBrandingClasses } from '../context/BrandingContext';

export interface DashboardLayoutProps {
  children: React.ReactNode;
  userName?: string;
  companyName?: string;
  logoUrl?: string;
  onLogout?: () => void;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  children,
  userName,
  companyName,
  logoUrl,
  onLogout
}) => {
  const brandingClasses = useBrandingClasses();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Items del menú principal
  const navItems: NavItem[] = [
    {
      label: 'Dashboard',
      href: '/',
      active: window.location.pathname === '/'
    },
    {
      label: 'Clientes',
      href: '/clientes',
      active: window.location.pathname === '/clientes'
    }
  ];

  // Items del sidebar
  const sidebarItems: SidebarItem[] = [
    {
      label: 'Dashboard',
      href: '/',
      active: window.location.pathname === '/',
      icon: (
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5a2 2 0 012-2h4a2 2 0 012 2v6H8V5z" />
        </svg>
      )
    },
    {
      label: 'Clientes',
      href: '/clientes',
      active: window.location.pathname === '/clientes',
      icon: (
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      )
    },
    {
      label: 'Usuarios',
      href: '/usuarios',
      active: window.location.pathname === '/usuarios',
      icon: (
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
        </svg>
      )
    },
    {
      label: 'Configuración',
      href: '/configuracion',
      active: window.location.pathname === '/configuracion',
      icon: (
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      )
    }
  ];

  return (
    <div className="min-h-screen" style={brandingClasses.styles.background}>
      {/* Navbar */}
      <Navbar
        logoUrl={logoUrl}
        companyName={companyName}
        userName={userName}
        onLogout={onLogout}
        menuItems={navItems}
      />

      <div className="flex">
        {/* Sidebar Desktop */}
        <Sidebar items={sidebarItems} />

        {/* Sidebar Mobile */}
        <SidebarMobile
          items={sidebarItems}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        {/* Contenido principal */}
        <div className="flex-1 overflow-hidden">
          {/* Botón hamburguesa para sidebar móvil */}
          <div className="md:hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
              <button
                onClick={() => setSidebarOpen(true)}
                className="p-2 rounded-md text-gray-600 hover:bg-gray-100 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-inset"
                style={{ '--tw-ring-color': brandingClasses.styles.primary.backgroundColor } as React.CSSProperties}
              >
                <span className="sr-only">Abrir sidebar</span>
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>

          {/* Área de contenido */}
          <main className="flex-1 relative overflow-y-auto focus:outline-none">
            <div className="py-6">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
                {children}
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};