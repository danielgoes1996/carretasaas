-- Agregar campos de branding a la tabla empresas
-- Ejecutar en SQL Editor de Supabase

ALTER TABLE "empresas"
ADD COLUMN IF NOT EXISTS "logoUrl" TEXT,
ADD COLUMN IF NOT EXISTS "primary" TEXT DEFAULT '#2E7D32',
ADD COLUMN IF NOT EXISTS "secondary" TEXT DEFAULT '#FBC02D',
ADD COLUMN IF NOT EXISTS "neutral" TEXT DEFAULT '#333333',
ADD COLUMN IF NOT EXISTS "background" TEXT DEFAULT '#F5F5F5',
ADD COLUMN IF NOT EXISTS "font" TEXT DEFAULT 'Inter';