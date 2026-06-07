import { Router } from 'express';
import multer from 'multer';
import { uploadAvatar } from './userHandler';
import { requireAuth } from '../../middlewares/requireAuth';

const router = Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // Limit 5mb ?
});

router.post('/avatar', requireAuth, upload.single('avatar'), uploadAvatar);

export default router;
