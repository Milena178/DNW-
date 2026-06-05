import { Router } from 'express';
import multer from 'multer';
import { uploadAvatar } from './userHandler';

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post('/avatar', upload.single('avatar'), uploadAvatar);

export default router;
