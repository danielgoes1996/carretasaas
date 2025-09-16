import { Request, Response } from 'express';
import { z } from 'zod';
import prisma from '../config/database';

const createClienteSchema = z.object({
  nombre: z.string().min(1, 'Nombre requerido'),
  direccion: z.string().min(1, 'Dirección requerida'),
  telefono: z.string().optional(),
  tipo: z.string().optional(),
  lat: z.number().optional(),
  lng: z.number().optional()
});

const updateClienteSchema = z.object({
  nombre: z.string().min(1, 'Nombre requerido').optional(),
  direccion: z.string().min(1, 'Dirección requerida').optional(),
  telefono: z.string().optional(),
  tipo: z.string().optional(),
  lat: z.number().optional(),
  lng: z.number().optional(),
  activo: z.boolean().optional()
});

export const createCliente = async (req: Request, res: Response): Promise<void> => {
  try {
    const clienteData = createClienteSchema.parse(req.body);
    const { empresaId } = req.user!;

    const existingCliente = await prisma.cliente.findFirst({
      where: {
        nombre: clienteData.nombre,
        direccion: clienteData.direccion,
        empresaId
      }
    });

    if (existingCliente) {
      res.status(409).json({
        ok: false,
        error: 'Ya existe un cliente con ese nombre y dirección en esta empresa'
      });
      return;
    }

    const nuevoCliente = await prisma.cliente.create({
      data: {
        ...clienteData,
        empresaId
      }
    });

    res.status(201).json({
      ok: true,
      data: nuevoCliente
    });

  } catch (error) {
    console.error('Error al crear cliente:', error);
    res.status(500).json({
      ok: false,
      error: 'Error interno del servidor'
    });
  }
};

export const getClientes = async (req: Request, res: Response): Promise<void> => {
  try {
    const { empresaId } = req.user!;
    const { activo, search, page = '1', limit = '10' } = req.query;

    const pageNum = parseInt(page as string);
    const limitNum = parseInt(limit as string);
    const skip = (pageNum - 1) * limitNum;

    const where: any = { empresaId };

    if (activo !== undefined) {
      where.activo = activo === 'true';
    }

    if (search) {
      where.OR = [
        { nombre: { contains: search as string, mode: 'insensitive' } },
        { direccion: { contains: search as string, mode: 'insensitive' } },
        { telefono: { contains: search as string, mode: 'insensitive' } }
      ];
    }

    const [clientes, total] = await Promise.all([
      prisma.cliente.findMany({
        where,
        orderBy: { fechaAlta: 'desc' },
        skip,
        take: limitNum
      }),
      prisma.cliente.count({ where })
    ]);

    res.json({
      ok: true,
      data: {
        clientes,
        pagination: {
          page: pageNum,
          limit: limitNum,
          total,
          pages: Math.ceil(total / limitNum)
        }
      }
    });

  } catch (error) {
    console.error('Error al obtener clientes:', error);
    res.status(500).json({
      ok: false,
      error: 'Error interno del servidor'
    });
  }
};

export const getClienteById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { empresaId } = req.user!;

    const cliente = await prisma.cliente.findFirst({
      where: {
        id,
        empresaId
      }
    });

    if (!cliente) {
      res.status(404).json({
        ok: false,
        error: 'Cliente no encontrado'
      });
      return;
    }

    res.json({
      ok: true,
      data: cliente
    });

  } catch (error) {
    console.error('Error al obtener cliente:', error);
    res.status(500).json({
      ok: false,
      error: 'Error interno del servidor'
    });
  }
};

export const updateCliente = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { empresaId } = req.user!;
    const updateData = updateClienteSchema.parse(req.body);

    const existingCliente = await prisma.cliente.findFirst({
      where: {
        id,
        empresaId
      }
    });

    if (!existingCliente) {
      res.status(404).json({
        ok: false,
        error: 'Cliente no encontrado'
      });
      return;
    }

    if (updateData.nombre && updateData.direccion) {
      const duplicateCliente = await prisma.cliente.findFirst({
        where: {
          nombre: updateData.nombre,
          direccion: updateData.direccion,
          empresaId,
          NOT: { id }
        }
      });

      if (duplicateCliente) {
        res.status(409).json({
          ok: false,
          error: 'Ya existe otro cliente con ese nombre y dirección en esta empresa'
        });
        return;
      }
    }

    const clienteActualizado = await prisma.cliente.update({
      where: { id },
      data: updateData
    });

    res.json({
      ok: true,
      data: clienteActualizado
    });

  } catch (error) {
    console.error('Error al actualizar cliente:', error);
    res.status(500).json({
      ok: false,
      error: 'Error interno del servidor'
    });
  }
};

export const deleteCliente = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { empresaId } = req.user!;

    const existingCliente = await prisma.cliente.findFirst({
      where: {
        id,
        empresaId
      }
    });

    if (!existingCliente) {
      res.status(404).json({
        ok: false,
        error: 'Cliente no encontrado'
      });
      return;
    }

    await prisma.cliente.update({
      where: { id },
      data: { activo: false }
    });

    res.json({
      ok: true,
      data: { message: 'Cliente desactivado correctamente' }
    });

  } catch (error) {
    console.error('Error al eliminar cliente:', error);
    res.status(500).json({
      ok: false,
      error: 'Error interno del servidor'
    });
  }
};