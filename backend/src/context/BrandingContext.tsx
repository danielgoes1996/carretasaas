import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Branding } from '../types';

// Branding por defecto de Carreta (Verde)
const defaultBranding: Branding = {
  logoUrl: undefined,
  primary: '#2E7D32',    // Verde Carreta
  secondary: '#FBC02D',  // Amarillo
  neutral: '#333333',    // Gris oscuro
  background: '#F5F5F5', // Gris claro
  font: 'Inter'
};

interface BrandingContextType {
  branding: Branding;
  setBranding: (branding: Branding) => void;
  updateBranding: (updates: Partial<Branding>) => void;
  resetBranding: () => void;
  cssVariables: Record<string, string>;
}

const BrandingContext = createContext<BrandingContextType | undefined>(undefined);

interface BrandingProviderProps {
  children: ReactNode;
  initialBranding?: Branding;
}

export const BrandingProvider: React.FC<BrandingProviderProps> = ({
  children,
  initialBranding
}) => {
  const [branding, setBrandingState] = useState<Branding>(
    initialBranding || defaultBranding
  );

  // Convertir branding a CSS variables para usar en componentes
  const cssVariables = React.useMemo(() => ({
    '--color-primary': branding.primary,
    '--color-secondary': branding.secondary,
    '--color-neutral': branding.neutral,
    '--color-background': branding.background,
    '--font-family': branding.font,
  }), [branding]);

  // Aplicar CSS variables al documento
  useEffect(() => {
    const root = document.documentElement;
    Object.entries(cssVariables).forEach(([property, value]) => {
      root.style.setProperty(property, value);
    });
  }, [cssVariables]);

  const setBranding = (newBranding: Branding) => {
    setBrandingState(newBranding);
    // Persistir en localStorage para mantener entre sesiones
    localStorage.setItem('carreta-branding', JSON.stringify(newBranding));
  };

  const updateBranding = (updates: Partial<Branding>) => {
    const updatedBranding = { ...branding, ...updates };
    setBranding(updatedBranding);
  };

  const resetBranding = () => {
    setBranding(defaultBranding);
    localStorage.removeItem('carreta-branding');
  };

  // Cargar branding desde localStorage al inicializar
  useEffect(() => {
    if (!initialBranding) {
      const savedBranding = localStorage.getItem('carreta-branding');
      if (savedBranding) {
        try {
          const parsed = JSON.parse(savedBranding);
          setBrandingState(parsed);
        } catch (error) {
          console.warn('Error parsing saved branding:', error);
        }
      }
    }
  }, [initialBranding]);

  return (
    <BrandingContext.Provider value={{
      branding,
      setBranding,
      updateBranding,
      resetBranding,
      cssVariables
    }}>
      {children}
    </BrandingContext.Provider>
  );
};

export const useBranding = () => {
  const context = useContext(BrandingContext);
  if (context === undefined) {
    throw new Error('useBranding must be used within a BrandingProvider');
  }
  return context;
};

// Hook para generar clases de Tailwind basadas en branding
export const useBrandingClasses = () => {
  const { branding } = useBranding();

  return {
    // Clases para colores de fondo
    bgPrimary: `bg-[${branding.primary}]`,
    bgSecondary: `bg-[${branding.secondary}]`,
    bgNeutral: `bg-[${branding.neutral}]`,
    bgBackground: `bg-[${branding.background}]`,

    // Clases para colores de texto
    textPrimary: `text-[${branding.primary}]`,
    textSecondary: `text-[${branding.secondary}]`,
    textNeutral: `text-[${branding.neutral}]`,

    // Clases para bordes
    borderPrimary: `border-[${branding.primary}]`,
    borderSecondary: `border-[${branding.secondary}]`,
    borderNeutral: `border-[${branding.neutral}]`,

    // Fuente
    fontFamily: `font-['${branding.font}']`,

    // Estilos CSS-in-JS para elementos que necesiten colores dinámicos
    styles: {
      primary: { backgroundColor: branding.primary },
      secondary: { backgroundColor: branding.secondary },
      neutral: { backgroundColor: branding.neutral },
      background: { backgroundColor: branding.background },
      textPrimary: { color: branding.primary },
      textSecondary: { color: branding.secondary },
      textNeutral: { color: branding.neutral },
    }
  };
};