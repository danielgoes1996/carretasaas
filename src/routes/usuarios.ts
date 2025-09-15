import { Router } from 'express';
import { createUsuario, getUsuarios } from '../controllers/usuarios';
import { auth, requireAdmin } from '../middleware/auth';

const router = Router();

router.use(auth);

router.post('/', requireAdmin, createUsuario);
router.get('/', getUsuarios);

export default router;