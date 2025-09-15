import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import prisma from '../config/database';

const createUsuarioSchema = z.object({
  nombre: z.string().min(1, 'Nombre requerido'),
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Password debe tener al menos 6 caracteres'),
  rol: z.enum(['ADMIN', 'OPERADOR']).default('OPERADOR')
});

export const createUsuario = async (req: Request, res: Response): Promise<void> => {
  try {
    const { nombre, email, password, rol } = createUsuarioSchema.parse(req.body);
    const { empresaId } = req.user!;

    const existingUsuario = await prisma.usuario.findUnique({
      where: { email }
    });

    if (existingUsuario) {
      res.status(409).json({
        ok: false,
        error: 'Ya existe un usuario con ese email'
      });
      return;
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const nuevoUsuario = await prisma.usuario.create({
      data: {
        nombre,
        email,
        passwordHash,
        rol,
        empresaId
      },
      select: {
        id: true,
        nombre: true,
        email: true,
        rol: true,
        createdAt: true
      }
    });

    res.status(201).json({
      ok: true,
      data: nuevoUsuario
    });

  } catch (error) {
    console.error('Error al crear usuario:', error);
    res.status(500).json({
      ok: false,
      error: 'Error interno del servidor'
    });
  }
};

export const getUsuarios = async (req: Request, res: Response): Promise<void> => {
  try {
    const { empresaId } = req.user!;

    const usuarios = await prisma.usuario.findMany({
      where: { empresaId },
      select: {
        id: true,
        nombre: true,
        email: true,
        rol: true,
        createdAt: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    res.json({
      ok: true,
      data: usuarios
    });

  } catch (error) {
    console.error('Error al obtener usuarios:', error);
    res.status(500).json({
      ok: false,
      error: 'Error interno del servidor'
    });
  }
};