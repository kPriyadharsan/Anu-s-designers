import { Router } from 'express';
import healthRoutes from './healthRoutes.js';
import enquiryRoutes from './enquiryRoutes.js';

const router = Router();

router.use('/health', healthRoutes);
router.use('/enquiries', enquiryRoutes);

export default router;
