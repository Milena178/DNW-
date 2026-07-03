import { Router } from 'express';
import { getAllMaterials } from './materialHandler';

const router = Router();

router.get('/', getAllMaterials);

export default router;
