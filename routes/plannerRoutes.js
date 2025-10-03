import express from 'express';
import { saveStudyPlan, getUserPlans } from '../controllers/plannerController.js';
import authenticate from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/save', authenticate, saveStudyPlan);
router.get('/myplans', authenticate, getUserPlans);

export default router;
