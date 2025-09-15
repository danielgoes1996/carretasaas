import { Request, Response, NextFunction } from 'express';
import { verifyToken, JwtPayload } from '../utils/jwt';

declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}

export const auth = (req: Request, res: Response, next: NextFunction): void => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.status(401).json({
        ok: false,
        error: 'Token de acceso requerido'
      });
      return;
    }

    const token = authHeader.substring(7);
    const payload = verifyToken(token);

    req.user = payload;
    next();
  } catch (error) {
    res.status(401).json({
      ok: false,
      error: 'Token inválido'
    });
  }
};

export const requireAdmin = (req: Request, res: Response, next: NextFunction): void => {
  if (!req.user) {
    res.status(401).json({
      ok: false,
      error: 'Usuario no autenticado'
    });
    return;
  }

  if (req.user.rol !== 'ADMIN') {
    res.status(403).json({
      ok: false,
      error: 'Acceso denegado. Se requiere rol de administrador'
    });
    return;
  }

  next();
};