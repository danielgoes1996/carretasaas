import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';

export const errorHandler = (
  error: any,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  console.error('Error:', error);

  if (error instanceof ZodError) {
    res.status(400).json({
      ok: false,
      error: 'Datos de entrada inválidos',
      details: error.errors.map(err => ({
        field: err.path.join('.'),
        message: err.message
      }))
    });
    return;
  }

  if (error.code === 'P2002') {
    res.status(409).json({
      ok: false,
      error: 'Ya existe un registro con esos datos'
    });
    return;
  }

  if (error.code === 'P2025') {
    res.status(404).json({
      ok: false,
      error: 'Registro no encontrado'
    });
    return;
  }

  res.status(500).json({
    ok: false,
    error: 'Error interno del servidor'
  });
};