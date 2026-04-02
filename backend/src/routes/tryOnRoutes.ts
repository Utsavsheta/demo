import { Router } from 'express';
import { createTryOn, deleteHistory, getHistory } from '../controllers/tryOnController';

const router = Router();
router.post('/try-on', createTryOn);
router.get('/history', getHistory);
router.delete('/history/:id', deleteHistory);

export default router;
