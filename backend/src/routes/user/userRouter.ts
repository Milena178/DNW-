import { Router } from 'express';
import multer from 'multer';
import { uploadAvatar } from './userHandler';
import { requireAuth } from '../../middlewares/requireAuth';

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post('/avatar', requireAuth, upload.single('avatar'), uploadAvatar);

export default router;
