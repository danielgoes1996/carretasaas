import { Router } from 'express';
import authRoutes from './auth';
import usuariosRoutes from './usuarios';
import clientesRoutes from './clientes';
import empresaRoutes from './empresa';

const router = Router();

router.use('/auth', authRoutes);
router.use('/usuarios', usuariosRoutes);
router.use('/clientes', clientesRoutes);
router.use('/empresa', empresaRoutes);

router.get('/health', (req, res) => {
  res.json({
    ok: true,
    message: 'Carreta SaaS API funcionando correctamente',
    timestamp: new Date().toISOString()
  });
});

export default router;