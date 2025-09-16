import { Router } from 'express';
import { getBranding } from '../controllers/empresa';
import { auth } from '../middleware/auth';

const router = Router();

router.use(auth);

router.get('/branding', getBranding);

export default router;