import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import prisma from '../config/database';
import { generateToken } from '../utils/jwt';

const registerSchema = z.object({
  empresa: z.object({
    nombre: z.string().min(1, 'Nombre de empresa requerido'),
    rfc: z.string().optional(),
    direccion: z.string().optional(),
    email: z.string().email('Email inválido')
  }),
  usuario: z.object({
    nombre: z.string().min(1, 'Nombre de usuario requerido'),
    email: z.string().email('Email inválido'),
    password: z.string().min(6, 'Password debe tener al menos 6 caracteres')
  })
});

const loginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(1, 'Password requerido')
});

export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { empresa, usuario } = registerSchema.parse(req.body);

    const existingEmpresa = await prisma.empresa.findUnique({
      where: { email: empresa.email }
    });

    if (existingEmpresa) {
      res.status(409).json({
        ok: false,
        error: 'Ya existe una empresa con ese email'
      });
      return;
    }

    const existingUsuario = await prisma.usuario.findUnique({
      where: { email: usuario.email }
    });

    if (existingUsuario) {
      res.status(409).json({
        ok: false,
        error: 'Ya existe un usuario con ese email'
      });
      return;
    }

    const passwordHash = await bcrypt.hash(usuario.password, 12);

    const result = await prisma.$transaction(async (tx) => {
      const nuevaEmpresa = await tx.empresa.create({
        data: {
          nombre: empresa.nombre,
          rfc: empresa.rfc,
          direccion: empresa.direccion,
          email: empresa.email
        }
      });

      const nuevoUsuario = await tx.usuario.create({
        data: {
          nombre: usuario.nombre,
          email: usuario.email,
          passwordHash,
          rol: 'ADMIN',
          empresaId: nuevaEmpresa.id
        }
      });

      return { empresa: nuevaEmpresa, usuario: nuevoUsuario };
    });

    const token = generateToken({
      id: result.usuario.id,
      empresaId: result.empresa.id,
      rol: result.usuario.rol
    });

    res.status(201).json({
      ok: true,
      data: {
        token,
        usuario: {
          id: result.usuario.id,
          nombre: result.usuario.nombre,
          email: result.usuario.email,
          rol: result.usuario.rol
        },
        empresa: {
          id: result.empresa.id,
          nombre: result.empresa.nombre,
          email: result.empresa.email
        }
      }
    });

  } catch (error) {
    console.error('Error detallado en register:', error);
    if (error instanceof z.ZodError) {
      res.status(400).json({
        ok: false,
        error: 'Datos de entrada inválidos',
        details: error.errors
      });
      return;
    }
    res.status(500).json({
      ok: false,
      error: 'Error interno del servidor',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = loginSchema.parse(req.body);

    const usuario = await prisma.usuario.findUnique({
      where: { email },
      include: {
        empresa: {
          select: {
            id: true,
            nombre: true,
            email: true
          }
        }
      }
    });

    if (!usuario) {
      res.status(401).json({
        ok: false,
        error: 'Credenciales inválidas'
      });
      return;
    }

    const passwordValido = await bcrypt.compare(password, usuario.passwordHash);

    if (!passwordValido) {
      res.status(401).json({
        ok: false,
        error: 'Credenciales inválidas'
      });
      return;
    }

    const token = generateToken({
      id: usuario.id,
      empresaId: usuario.empresaId,
      rol: usuario.rol
    });

    res.json({
      ok: true,
      data: {
        token,
        usuario: {
          id: usuario.id,
          nombre: usuario.nombre,
          email: usuario.email,
          rol: usuario.rol
        },
        empresa: {
          id: usuario.empresa.id,
          nombre: usuario.empresa.nombre,
          email: usuario.empresa.email
        }
      }
    });

  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({
      ok: false,
      error: 'Error interno del servidor'
    });
  }
};