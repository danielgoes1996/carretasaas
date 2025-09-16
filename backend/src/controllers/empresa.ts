import { Request, Response } from 'express';
import prisma from '../config/database';

export const getBranding = async (req: Request, res: Response): Promise<void> => {
  try {
    const { empresaId } = req.user!;

    const empresa = await prisma.empresa.findUnique({
      where: { id: empresaId },
      select: {
        logoUrl: true,
        primary: true,
        secondary: true,
        neutral: true,
        background: true,
        font: true
      }
    });

    if (!empresa) {
      res.status(404).json({
        ok: false,
        error: 'Empresa no encontrada'
      });
      return;
    }

    res.json({
      ok: true,
      data: {
        logoUrl: empresa.logoUrl,
        primary: empresa.primary,
        secondary: empresa.secondary,
        neutral: empresa.neutral,
        background: empresa.background,
        font: empresa.font
      }
    });

  } catch (error) {
    console.error('Error al obtener branding:', error);
    res.status(500).json({
      ok: false,
      error: 'Error interno del servidor'
    });
  }
};